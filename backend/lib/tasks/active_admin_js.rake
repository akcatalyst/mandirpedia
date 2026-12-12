# Admin JavaScript (jQuery, rails-ujs, jQuery UI, ActiveAdmin) in one file.
#
# ActiveAdmin's active_admin/base.js is written for Sprockets: it lists its
# parts as "//= require" lines. This app uses Propshaft, which doesn't follow
# those lines, so the admin used to get a file holding only that comment. With
# no jQuery or rails-ujs, Delete links opened the record instead of deleting
# it, and batch actions, confirm boxes and date pickers did nothing.
#
# This task follows the require lines itself, from the installed gems, and
# writes app/assets/builds/active_admin.js. It runs before assets:precompile
# (every deploy), so it stays in step with gem updates. In development run
# bin/rails active_admin:js once (bin/setup does it).
namespace :active_admin do
  desc "Build app/assets/builds/active_admin.js from the ActiveAdmin and jquery-rails gems"
  task :js do
    roots = %w[activeadmin jquery-rails].flat_map do |name|
      gem_dir = Gem.loaded_specs.fetch(name).full_gem_path
      %w[app/assets/javascripts vendor/assets/javascripts].map { |dir| File.join(gem_dir, dir) }
    end

    seen = {}
    build = lambda do |logical|
      path = roots.map { |root| File.join(root, "#{logical}.js") }.find { |p| File.file?(p) }
      raise "active_admin:js: can't find #{logical}.js in #{roots.join(', ')}" unless path
      next "" if seen[path]

      seen[path] = true
      source = File.read(path)
      requires = source.scan(%r{^\s*//=\s*require\s+(\S+)\s*$}).flatten
      own = source.gsub(%r{^\s*//=\s*require(?:_self)?\b.*$\n?}, "")
      # Parts first, then the file itself (what require_self at the end means).
      (requires.map { |dep| build.call(dep) } << own).join("\n")
    end

    out = Rails.root.join("app/assets/builds/active_admin.js")
    FileUtils.mkdir_p(out.dirname)
    File.write(out, "// Built by bin/rails active_admin:js. Do not edit.\n#{build.call('active_admin/base')}")
    puts "active_admin:js: wrote #{out.relative_path_from(Rails.root)} (#{File.size(out) / 1024} KB)"
  end
end

Rake::Task["assets:precompile"].enhance(["active_admin:js"]) if Rake::Task.task_defined?("assets:precompile")
