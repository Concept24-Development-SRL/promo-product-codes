import IndexField from './components/IndexField'
import DetailField from './components/DetailField'
import FormField from './components/FormField'
Nova.booting((app, store) => {
    app.component('index-promo-product-codes', IndexField)
    app.component('detail-promo-product-codes', DetailField)
    app.component('form-promo-product-codes', FormField)
})
