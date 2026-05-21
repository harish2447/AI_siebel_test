if (typeof(SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR");
 define("siebel/custom/VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR", ["siebel/phyrenderer"],
  function () {
   SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR = (function () {

    function VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR(pm) {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR, SiebelAppFacade.PhysicalRenderer);
	   var pm,fullId,controls,finanPos="N",finanStat="N";

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.prototype.Init = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.superclass.Init.apply(this, arguments);
		pm = this.GetPM();
		fullId = pm.Get("GetFullId");
		controls = pm.Get("GetControls");
		pm.AddMethod("FieldChange", ChangeFieldValue, {
			sequence: true,
			scope: pm
		});
    }
	function ChangeFieldValue(FieldName, FieldValue)
	{	
		if(FieldName.GetName() == "VFFinancialPosition")
		{
			finanPos="N";
			if(FieldValue != "")
				finanPos = "Y";
		}
		if(FieldName.GetName() == "VFFinancialStatus")
		{
			finanStat="N";
			if(FieldValue != "")
				finanStat = "Y";
		}
		if(finanStat == "Y" && finanPos =="Y"){
			$("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Credit Check Legal Disclaimer Applet TBUI - SSJ'].GetFullId()).removeClass('VFDisplayNone');
			$("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Intended Handset List Applet – TBUI - SSJ'].GetFullId()).removeClass('VFDisplayNone');
		}
	}
    VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.prototype.ShowUI = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.superclass.ShowUI.apply(this, arguments);
	 $(".ssj-empstat-viewdef-btn, .ssj-cr-chk-es-vd-btn").wrapAll("<div class='ssj-fulflmnt-inline-flex-gap10'></div>");
	 $(".ssj-empocc-viewdef-btn, .ssj-cr-chk-occ-vd-btn").wrapAll("<div class='ssj-fulflmnt-inline-flex-gap10'></div>");
	 $("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Credit Check Legal Disclaimer Applet TBUI - SSJ'].GetFullId()).addClass('VFDisplayNone');
	 $("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Intended Handset List Applet – TBUI - SSJ'].GetFullId()).addClass('VFDisplayNone');
	 if($('[name="' + controls['VFFinancialStatus'].GetInputName() + '"]').val()!="" && $('[name="' + controls['VFFinancialPosition'].GetInputName() + '"]').val()!="")
	 {
		$("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Credit Check Legal Disclaimer Applet TBUI - SSJ'].GetFullId()).removeClass('VFDisplayNone');
		$("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Intended Handset List Applet – TBUI - SSJ'].GetFullId()).removeClass('VFDisplayNone');
	 }
    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.prototype.BindData = function (bRefresh) {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.superclass.BindData.apply(this, arguments);
	 if($('[name="' + controls['VFFinancialStatus'].GetInputName() + '"]').val()!="" && $('[name="' + controls['VFFinancialPosition'].GetInputName() + '"]').val()!="")
	 {
		$("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Credit Check Legal Disclaimer Applet TBUI - SSJ'].GetFullId()).removeClass('VFDisplayNone');
		$("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Intended Handset List Applet – TBUI - SSJ'].GetFullId()).removeClass('VFDisplayNone');
	 }
	 else
	 {
		$("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Credit Check Legal Disclaimer Applet TBUI - SSJ'].GetFullId()).addClass('VFDisplayNone');
		$("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Intended Handset List Applet – TBUI - SSJ'].GetFullId()).addClass('VFDisplayNone'); 
	 }
    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.prototype.BindEvents = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.superclass.BindEvents.apply(this, arguments);
    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.prototype.EndLife = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR.superclass.EndLife.apply(this, arguments);
    }

    return VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR;
   }()
  );
  return "SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUISSJPR";
 })
}
