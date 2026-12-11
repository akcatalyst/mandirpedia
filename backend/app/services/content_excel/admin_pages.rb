# Adds Excel import and export to an admin page:
#   extend ContentExcel::AdminPages
module ContentExcel::AdminPages
  XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet".freeze

  def self.extended(page)
    page.instance_eval do
      action_item(:import_excel, only: :index) { link_to "Import from Excel", url_for(action: :import_excel) }
      action_item(:export_excel, only: :index) { link_to "Export to Excel", url_for(action: :export_excel) }

      collection_action :import_excel, method: [:get, :post] do
        @page_title = "Import from Excel"
        @columns = ContentExcel.columns(resource_class)

        if request.post?
          if params[:file].respond_to?(:path)
            zip = params[:zip] if params[:zip].respond_to?(:path)
            result = ContentExcel::Import.new(resource_class, file: params[:file], zip: zip).call
            if result.success?
              next redirect_to collection_path, notice: "Import finished: #{result.created} added, #{result.updated} updated."
            end
            @errors = result.errors
          else
            @errors = ["Please choose a file."]
          end
        end

        render "admin/content_excel/import", layout: "active_admin", status: @errors ? :unprocessable_entity : :ok
      end

      collection_action :export_excel, method: :get do
        items = resource_class.ordered.includes(:category).with_attached_image
        send_data ContentExcel::Export.new(resource_class, items).to_xlsx, type: XLSX,
                  filename: "#{resource_class.table_name}-#{Date.current}.xlsx"
      end

      collection_action :excel_template, method: :get do
        send_data ContentExcel::Export.new(resource_class, []).to_xlsx, type: XLSX,
                  filename: "#{resource_class.table_name}-template.xlsx"
      end
    end
  end
end
