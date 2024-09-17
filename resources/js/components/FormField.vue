<template>
    <DefaultField :field="field" :errors="errors" :full-width-content="true">
        <template #field>
            <div class="form-input form-input-bordered px-0 overflow-hidden">
                <textarea ref="theTextarea"></textarea>
            </div>
        </template>
    </DefaultField>
</template>



<script>
import CodeMirror from 'codemirror'

import { FormField, HandlesValidationErrors } from 'laravel-nova'

export default {
    mixins: [HandlesValidationErrors, FormField],

    data: () => ({ codemirror: null }),

    /**
     * Mount the component.
     */
    mounted() {
        const config = {
            ...{
                tabSize: 4,
                indentWithTabs: true,
                lineWrapping: true,
                lineNumbers: true,
                viewportMargin: Infinity,
            },
            ...this.field.options,
        }

        this.codemirror = CodeMirror.fromTextArea(this.$refs.theTextarea, config)

        this.doc.on('change', (cm, changeObj) => {
            this.value = cm.getValue()
        })

        this.doc.setValue(this.field.value)
    },
    methods:{

    },
    computed: {
        doc() {
            return this.codemirror.getDoc()
        },
    },
}
</script>

<style>
.dark .CodeMirror-gutters{
    background: #090300;
    border-right: 1px solid #090300;
}
.CodeMirror {
    min-height: 50px;
    font: 14px/1.5 Menlo, Consolas, Monaco, 'Andale Mono', monospace;
    box-sizing: border-box;
    height: auto;
    margin: auto;
    position: relative;
    z-index: 0;
    width: 100%;
}

.CodeMirror-wrap {
    padding: 0.5rem;
}

.CodeMirror-scroll {
    height: auto;
    overflow: visible;
    box-sizing: border-box;
}
</style>

