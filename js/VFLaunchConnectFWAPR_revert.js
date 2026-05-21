if (typeof(SiebelAppFacade.VFLaunchConnectFWAPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VFLaunchConnectFWAPR");
 define("siebel/custom/VFLaunchConnectFWAPR", ["siebel/phyrenderer"],
  function () {
   SiebelAppFacade.VFLaunchConnectFWAPR = (function () {

    function VFLaunchConnectFWAPR(pm) {
     SiebelAppFacade.VFLaunchConnectFWAPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VFLaunchConnectFWAPR, SiebelAppFacade.PhysicalRenderer);
	
    VFLaunchConnectFWAPR.prototype.Init = function () {
     SiebelAppFacade.VFLaunchConnectFWAPR.superclass.Init.apply(this, arguments);
    }

    VFLaunchConnectFWAPR.prototype.ShowUI = function () {
     SiebelAppFacade.VFLaunchConnectFWAPR.superclass.ShowUI.apply(this, arguments);
    }

    VFLaunchConnectFWAPR.prototype.BindData = function (bRefresh) {
     SiebelAppFacade.VFLaunchConnectFWAPR.superclass.BindData.apply(this, arguments);
		SiebelApp.S_App.SetProfileAttr("InvokeFWAConnect","");
    }

    VFLaunchConnectFWAPR.prototype.BindEvents = function () {
     SiebelAppFacade.VFLaunchConnectFWAPR.superclass.BindEvents.apply(this, arguments);
			$('[aria-label="Switch to Connect FWA"]').on("click", function () {
				if(SiebelApp.S_App.SetProfileAttr("DiscoveredCheck") != "Y"){
					alert("Discussed Coverage check with Customer should be selected to proceed");
					return false;
				}
				else
				SiebelApp.S_App.SetProfileAttr("InvokeFWAConnect","Yes");
			});
    }

    VFLaunchConnectFWAPR.prototype.EndLife = function () {
     SiebelAppFacade.VFLaunchConnectFWAPR.superclass.EndLife.apply(this, arguments);
    }

    return VFLaunchConnectFWAPR;
   }()
  );
  return "SiebelAppFacade.VFLaunchConnectFWAPR";
 });
}