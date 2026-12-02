Ext.define('Tualo.reportStatistics.lazy.readers.PivotAggregate', {
    extend: 'Ext.data.reader.Json',
    alias: 'reader.tualo-report-statistics-pivot-aggregate',

    onMetaChange: function (meta) {
        const { fields, clientIdProperty, ...readerMeta } = meta;

        if (!fields) {
            this.callParent([meta]);
            return;
        }

        // Let the base reader apply its settings without creating a default model.
        this.callParent([readerMeta]);
        this.metaData = meta;

        const model = Ext.define(null, {
            extend: 'Ext.data.Model',
            idProperty: '__rowid__',
            fields: fields,
            clientIdProperty: clientIdProperty
        });

        this.setModel(model);
        const proxy = this.getProxy();
        if (proxy) {
            proxy.setModel(model);
        }
    }
});
