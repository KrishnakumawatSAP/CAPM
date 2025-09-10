sap.ui.define(['sap/ui/core/mvc/ControllerExtension'], function (ControllerExtension) {
	'use strict';

	return ControllerExtension.extend('zinvoicesmain.ext.controller.ObjectPageExt', {
		// this section allows to extend lifecycle hooks or hooks provided by Fiori elements
		override: {
			/**
             * Called when a controller is instantiated and its View controls (if available) are already created.
             * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
             * @memberOf zinvoicesmain.ext.controller.ObjectPageExt
             */
			onInit: function () {
				// you can access the Fiori elements extensionAPI via this.base.getExtensionAPI
				var oModel = this.base.getExtensionAPI().getModel();
				  var oData = {
          nodes: [
            { id: "1", lane: "l1", title: "Draft", state: "Positive", texts: ["Created"] },
            { id: "2", lane: "l2", title: "Review", state: "Neutral", texts: ["In Review"] },
            { id: "3", lane: "l3", title: "Approved", state: "Positive", texts: ["Completed"] }
          ],
          lanes: [
            { id: "l1", icon: "sap-icon://document", label: "Draft", pos: 0 },
            { id: "l2", icon: "sap-icon://inspect", label: "Review", pos: 1 },
            { id: "l3", icon: "sap-icon://accept", label: "Approved", pos: 2 }
          ]
        };
		this.base.getView().setModel(new JSONModel(oData), "header");
			}
		}
	});
});
