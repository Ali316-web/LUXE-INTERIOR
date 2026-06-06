$(document).ready(function () {
    $('#category-filter').change(function () {
        let selectedCategory = $(this).val();

        if (selectedCategory == 'all') {
            $('.item').show();
        }

        else {
            $('.item').each(function () {
                var itemCategory = $(this).data('category');
                if (itemCategory == selectedCategory) {
                    $(this).show();
                }
                else {
                    $(this).hide();
                }
            });
        }
    })
})