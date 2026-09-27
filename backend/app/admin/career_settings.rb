ActiveAdmin.register CareerSetting do
  menu parent: "Careers", priority: 4, label: "Settings"
  actions :index, :new, :create, :edit, :update

  permit_params :general_applications_enabled, :future_opportunities_heading,
                :future_opportunities_message

  index do
    id_column
    column :general_applications_enabled
    column :future_opportunities_heading
    column :future_opportunities_message
    actions
  end

  form do |f|
    f.semantic_errors
    f.inputs "Future opportunities" do
      f.input :general_applications_enabled
      f.input :future_opportunities_heading
      f.input :future_opportunities_message
    end
    f.actions
  end

  controller do
    def new
      return redirect_to edit_admin_career_setting_path(CareerSetting.first) if CareerSetting.exists?

      super
    end
  end
end
