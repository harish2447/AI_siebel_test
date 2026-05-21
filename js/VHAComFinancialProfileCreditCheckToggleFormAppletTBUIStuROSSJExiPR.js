if (typeof(SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR");
 define("siebel/custom/VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR", ["siebel/phyrenderer"],
  function () {
   SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR = (function () {

    function VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR(pm) {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR, SiebelAppFacade.PhysicalRenderer);

    var pm,fullId,controls;
	VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.prototype.Init = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.superclass.Init.apply(this, arguments);
	 pm = this.GetPM();
     fullId = pm.Get("GetFullId");
     controls = pm.Get("GetControls");
	 pm.AddMethod("InvokeMethod", PreInvokeMethod, {
		sequence: true,
		scope: pm
     });
    }
	function PreInvokeMethod(methodName, psIn, lp, returnStructure) {
		console.log(methodName);
		if (methodName == "EditRec"){
			$('.vha-ssj-cr-chk-cur-addr-p').append("<div class='vha-ssj-cur-addr-pl-val'>" + pm.ExecuteMethod("GetFieldValue", controls["CurrentAddress"]) + "</div>");
		}
	}

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.prototype.ShowUI = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.superclass.ShowUI.apply(this, arguments);
    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.prototype.BindData = function (bRefresh) {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.superclass.BindData.apply(this, arguments);
    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.prototype.BindEvents = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.superclass.BindEvents.apply(this, arguments);
    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.prototype.EndLife = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR.superclass.EndLife.apply(this, arguments);
    }

    return VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR;
   }()
  );
  return "SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStuROSSJExiPR";
 })
}
