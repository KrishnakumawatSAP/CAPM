sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"invoicescustom/test/integration/pages/InvoiceMain"
], function (JourneyRunner, InvoiceMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('invoicescustom') + '/index.html',
        pages: {
			onTheInvoiceMain: InvoiceMain
        },
        async: true
    });

    return runner;
});

