# Popularity for Mehndi designs and AI prompts (part of AppItem).
# Guide: docs/apps/POPULARITY_API.md
#
#   views_count, uses_count, shares_count, likes_count  go up as events arrive
#   popular  (all time)  views×1 + likes×3 + shares×4 + uses×5
#   trending (7 days)    same weights, over the last 7 days, newer activity
#                        counting more (it halves every 3 days)
#
# Items with no score yet come after the others, in the admin's order, so a
# popular list looks like the normal one until there is data.
#
# Trending is stored in trending_score (items and categories) and refreshed
# at most once an hour, when someone asks for it. No background job needed.
module AppItemPopularity
  extend ActiveSupport::Concern

  WEIGHTS = { "view" => 1, "like" => 3, "share" => 4, "use" => 5, "open" => 1 }.freeze
  TRENDING_DAYS = 7
  TRENDING_HALF_LIFE_HOURS = 72
  TRENDING_REFRESH = 1.hour

  # "newest" is the same as "latest"; "default" (or nothing) is the admin's order.
  SORTS = %w[default popular trending latest newest].freeze

  included do
    has_many :content_events, as: :item, dependent: :delete_all
    has_many :content_likes, as: :item, dependent: :delete_all
  end

  class_methods do
    def popular_score_sql
      "(#{table_name}.views_count * #{WEIGHTS['view']} + #{table_name}.likes_count * #{WEIGHTS['like']} + " \
        "#{table_name}.shares_count * #{WEIGHTS['share']} + #{table_name}.uses_count * #{WEIGHTS['use']})"
    end

    # Ties and zero scores keep the admin's order; id last keeps paging stable.
    def sorted_by(sort)
      admin_order = [Arel.sql("#{table_name}.display_order ASC"), Arel.sql("#{table_name}.id DESC")]
      case sort.to_s
      when "popular" then reorder(Arel.sql("#{popular_score_sql} DESC"), *admin_order)
      when "trending" then reorder(Arel.sql("#{table_name}.trending_score DESC"), *admin_order)
      when "latest", "newest" then reorder(created_at: :desc, id: :desc)
      else ordered
      end
    end

    def category_class = reflect_on_association(:category).klass

    def refresh_trending_if_stale!
      key = "trending-refreshed/#{table_name}"
      return if Rails.cache.read(key)

      Rails.cache.write(key, true, expires_in: TRENDING_REFRESH)
      refresh_trending!
    end

    # Recomputes trending_score from the last 7 days: items from their events
    # and likes, categories from how often they were opened.
    def refresh_trending!
      transaction do
        AppItemPopularity.refresh_scores!(self, likes: true)
        AppItemPopularity.refresh_scores!(category_class, likes: false)
      end
    end
  end

  def popular_score
    views_count * WEIGHTS["view"] + likes_count * WEIGHTS["like"] + shares_count * WEIGHTS["share"] + uses_count * WEIGHTS["use"]
  end

  def self.refresh_scores!(klass, likes:)
    decay = "POWER(0.5, EXTRACT(EPOCH FROM (NOW() - created_at)) / 3600.0 / #{TRENDING_HALF_LIFE_HOURS})"
    kind_weight = ContentEvent.kinds.map { |name, value| "WHEN #{value} THEN #{WEIGHTS.fetch(name)}" }.join(" ")
    parts = ["SELECT item_id, (CASE kind #{kind_weight} END) * #{decay} AS points FROM content_events " \
             "WHERE item_type = :type AND created_at > :since"]
    parts << "SELECT item_id, #{WEIGHTS['like']} * #{decay} FROM content_likes WHERE item_type = :type AND created_at > :since" if likes

    klass.where("trending_score <> 0").update_all(trending_score: 0)
    klass.connection.exec_update(klass.sanitize_sql_array([<<~SQL, { type: klass.name, since: TRENDING_DAYS.days.ago }]))
      UPDATE #{klass.table_name} SET trending_score = s.score
      FROM (SELECT item_id, SUM(points) AS score FROM (#{parts.join(' UNION ALL ')}) recent GROUP BY item_id) s
      WHERE #{klass.table_name}.id = s.item_id
    SQL
  end
end
