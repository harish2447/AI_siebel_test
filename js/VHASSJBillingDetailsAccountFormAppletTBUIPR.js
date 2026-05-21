if (typeof(SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR");
 define("siebel/custom/VHASSJBillingDetailsAccountFormAppletTBUIPR", ["siebel/phyrenderer"],
  function () {
   SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR = (function () {

    function VHASSJBillingDetailsAccountFormAppletTBUIPR(pm) {
     SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHASSJBillingDetailsAccountFormAppletTBUIPR, SiebelAppFacade.PhysicalRenderer);
	
	var pm,fullId,controls;
    VHASSJBillingDetailsAccountFormAppletTBUIPR.prototype.Init = function () {
     SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR.superclass.Init.apply(this, arguments);
	  pm = this.GetPM();
      fullId = pm.Get("GetFullId");
      controls = pm.Get("GetControls");
    }

    VHASSJBillingDetailsAccountFormAppletTBUIPR.prototype.ShowUI = function () {
     SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR.superclass.ShowUI.apply(this, arguments);
    }

    VHASSJBillingDetailsAccountFormAppletTBUIPR.prototype.BindData = function (bRefresh) {
     SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR.superclass.BindData.apply(this, arguments);
		 if(pm.ExecuteMethod("GetFieldValue",controls['Account Status'])=="Active")
			{
				$(".vha-ssj-ba-status input").wrapAll("<div class='vha-ssj-ba-status-val'></div>");
				$('.vha-ssj-ba-status-val').append("<span class='dot_Class_Active'></span>");
			}
    }

    VHASSJBillingDetailsAccountFormAppletTBUIPR.prototype.BindEvents = function () {
     SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR.superclass.BindEvents.apply(this, arguments);
    }

    VHASSJBillingDetailsAccountFormAppletTBUIPR.prototype.EndLife = function () {
     SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR.superclass.EndLife.apply(this, arguments);
    }

    return VHASSJBillingDetailsAccountFormAppletTBUIPR;
   }()
  );
  return "SiebelAppFacade.VHASSJBillingDetailsAccountFormAppletTBUIPR";
 })
}
