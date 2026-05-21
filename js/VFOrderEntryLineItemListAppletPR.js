if (typeof(SiebelAppFacade.VFOrderEntryLineItemListAppletPR) === "undefined") {
   SiebelJS.Namespace("SiebelAppFacade.VFOrderEntryLineItemListAppletPR");
   define("siebel/custom/VFOrderEntryLineItemListAppletPR", ["siebel/jqgridrenderer"], function () {
       SiebelAppFacade.VFOrderEntryLineItemListAppletPR = (function () {
           function VFOrderEntryLineItemListAppletPR(pm) {
               SiebelAppFacade.VFOrderEntryLineItemListAppletPR.superclass.constructor.apply(this, arguments);
           }
           SiebelJS.Extend(VFOrderEntryLineItemListAppletPR, SiebelAppFacade.JQGridRenderer);
           VFOrderEntryLineItemListAppletPR.prototype.Init = function () {
               SiebelAppFacade.VFOrderEntryLineItemListAppletPR.superclass.Init.apply(this, arguments);
               var pm = this.GetPM();
			   var viewName = SiebelApp.S_App.GetActiveView().GetName();
               pm.AttachEventHandler("SelectionChange", function () {
                   toggleApplets(pm);
               });
           };
           function toggleApplets(pm) {
               try {
				   if (viewName === "VF Order Entry - SIM Allocation View") {
				   var controls = pm.Get("GetControls");
				   var segment = controls["Segment"];
                   var segVal = pm.ExecuteMethod("GetFieldValue", segment);
				   var type = controls["Type"];
                   var typeVal = pm.ExecuteMethod("GetFieldValue", type);
                   console.log("Segment:", segVal, "Type:", typeVal);
				   
                   if (segVal === "Business" && (typeVal === "Corporate" || typeVal === "Government")) {
						$("div[title='VHA EGW QR Codes Applet Native']").show();
						$("div[title='VHA QRCodes Applet Native']").hide();

						$("div[title='VHA EGW ESIM Contacts Applet']").show();
                   } else {
						$("div[title='VHA QRCodes Applet Native']").show();
						$("div[title='VHA EGW QR Codes Applet Native']").hide();

						$("div[title='VHA EGW ESIM Contacts Applet']").hide();
                   }
               }
			}		catch (e) {
                   console.log("Error in toggleApplets: ", e);
               }
           }
           VFOrderEntryLineItemListAppletPR.prototype.ShowUI = function () {
               SiebelAppFacade.VFOrderEntryLineItemListAppletPR.superclass.ShowUI.apply(this, arguments);
               toggleApplets(this.GetPM());
           };
           return VFOrderEntryLineItemListAppletPR;
       }());
       return "SiebelAppFacade.VFOrderEntryLineItemListAppletPR";
   });
}