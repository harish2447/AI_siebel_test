if (typeof(SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR");
 define("siebel/custom/VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR", ["siebel/phyrenderer"],
  function () {
   SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR = (function () {

    function VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR(pm) {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR, SiebelAppFacade.PhysicalRenderer);

	var pm, fullId, controls;
    VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.prototype.Init = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.superclass.Init.apply(this, arguments);
	pm = this.GetPM();
	fullId = pm.Get("GetFullId");
	controls = pm.Get("GetControls");

    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.prototype.ShowUI = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.superclass.ShowUI.apply(this, arguments);
	 $(".vha-ssj-crck-add-dur-yr, .vha-ssj-crck-add-dur-mon").wrapAll("<div class='vha-ssj-crck-emp-add-dur'></div>");
     $('.vha-ssj-crck-emp-add-dur').parent().prepend('<span id="vha-ssj-emp-addr-dur-yr_Label_Hd" title="Required Field" aria-label="Required Field"><IMG SRC="images/icon_req.gif" alt="Required Field"  align="top" border="0">Duration at current address</span>');
	 $('.ssj-cr-chk-prv-addr-val span').addClass('VFDisplayNone');
	$('.vha-ssj-cr-chk-cur-addr-val input').parent().addClass('VFDisplayNone');
    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.prototype.BindData = function (bRefresh) {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.superclass.BindData.apply(this, arguments);
	$('.vha-ssj-cr-chk-cur-addr-p').append("<div class='vha-ssj-cur-addr-pl-val'>" + pm.ExecuteMethod("GetFieldValue", controls["CurrentAddress"]) + "</div>");
    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.prototype.BindEvents = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.superclass.BindEvents.apply(this, arguments);
    }

    VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.prototype.EndLife = function () {
     SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR.superclass.EndLife.apply(this, arguments);
    }

    return VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR;
   }()
  );
  return "SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUICorpYSSJPR";
 })
}
