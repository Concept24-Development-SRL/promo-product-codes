Nova.booting((Vue, router, store) => {
    Vue.component('index-promo-product-codes', require('./components/IndexField'))
    Vue.component('detail-promo-product-codes', require('./components/DetailField'))
    Vue.component('form-promo-product-codes', require('./components/FormField'))
})
