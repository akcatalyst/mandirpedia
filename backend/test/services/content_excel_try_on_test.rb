require "test_helper"

class ContentExcelTryOnTest < ActiveSupport::TestCase
  def csv(text)
    file = temp_file(text, ".csv")
    ActionDispatch::Http::UploadedFile.new(tempfile: file, filename: "designs.csv", type: "text/csv")
  end

  test "Mehndi import and export carry the try-on image and placement" do
    result = ContentExcel::Import.new(Mehndi::Design, file: csv(<<~CSV)).call
      title,image,try_on_image,placement,published
      Palm,https://example.com/p.jpg,https://example.com/p.png,Full palm,yes
      Plain,https://example.com/q.jpg,,,yes
    CSV
    assert result.success?, result.errors.inspect
    assert_equal "full_palm", Mehndi::Design.find_by!(title: "Palm").placement
    assert_nil Mehndi::Design.find_by!(title: "Plain").overlay_url

    columns = ContentExcel.columns(Mehndi::Design)
    assert_includes columns, "try_on_image"
    assert_includes columns, "placement"
  end

  test "a bad placement stops the import" do
    result = ContentExcel::Import.new(Mehndi::Design, file: csv(<<~CSV)).call
      title,image,try_on_image,placement
      Palm,https://example.com/p.jpg,https://example.com/p.png,elbow
    CSV
    assert_not result.success?
    assert_match(/placement/i, result.errors.join)
  end

  test "Prompt AI has no try-on columns" do
    columns = ContentExcel.columns(PromptAi::Prompt)
    assert_not_includes columns, "try_on_image"
    assert_not_includes columns, "placement"
  end
end
