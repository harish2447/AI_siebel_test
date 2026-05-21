if (typeof(SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR) === "undefined") {
 
SiebelJS.Namespace("SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR");
define("siebel/custom/VFCreditCheckLegalDisclaimerAppletTBUISSJPR", ["siebel/phyrenderer"],
  function () {
   SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR = (function () {
 
    function VFCreditCheckLegalDisclaimerAppletTBUISSJPR(pm) {
     SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR.superclass.constructor.apply(this, arguments);
    }
 
    SiebelJS.Extend(VFCreditCheckLegalDisclaimerAppletTBUISSJPR, SiebelAppFacade.PhysicalRenderer);
	
	var pm, fullId, controls, controlName, controlVal;
	
    VFCreditCheckLegalDisclaimerAppletTBUISSJPR.prototype.Init = function () {
     SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR.superclass.Init.apply(this, arguments);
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
		if(FieldName.GetName() == "VF Credit Check Status")
		{
			console.log(FieldValue);
		}
		var msg =""
		if(FieldName.GetName() == "VF Credit Check Status" && FieldValue =="failed")
		{
			msg = `<div class='inline-alert inline-alert-success-cc'>Credit check approved.</div>`;
		} else {
			msg = `<div class='inline-alert inline-alert-success'><span class="vha-ssj-cc-sub-icon"></span>Authorisation for external credit check required.</div>`;
		}
		$(".vha-sfj-cc-dialogbox").find(".inline-alert").remove();
		$('.vha-sfj-cc-dialogbox').append(msg);
	}
	
	
    VFCreditCheckLegalDisclaimerAppletTBUISSJPR.prototype.ShowUI = function () {
     SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR.superclass.ShowUI.apply(this, arguments);
    }
 
    VFCreditCheckLegalDisclaimerAppletTBUISSJPR.prototype.BindData = function (bRefresh) {
     SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR.superclass.BindData.apply(this, arguments);
    }
 
    VFCreditCheckLegalDisclaimerAppletTBUISSJPR.prototype.BindEvents = function () {
     SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR.superclass.BindEvents.apply(this, arguments);
		console.log("VY");
		
	}
    VFCreditCheckLegalDisclaimerAppletTBUISSJPR.prototype.EndLife = function () {
     SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR.superclass.EndLife.apply(this, arguments);
    }
 
    return VFCreditCheckLegalDisclaimerAppletTBUISSJPR;
   }()
  );
  return "SiebelAppFacade.VFCreditCheckLegalDisclaimerAppletTBUISSJPR";
})
}