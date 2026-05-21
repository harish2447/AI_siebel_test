if (typeof(SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR");
 define("siebel/custom/VHAOfferGeoTagActiveGroupDetailsListAppletPR", ["siebel/jqgridrenderer"],
  function () {
   SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR = (function () {

    function VHAOfferGeoTagActiveGroupDetailsListAppletPR(pm) {
     SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHAOfferGeoTagActiveGroupDetailsListAppletPR, SiebelAppFacade.JQGridRenderer);

    VHAOfferGeoTagActiveGroupDetailsListAppletPR.prototype.Init = function () {
     SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR.superclass.Init.apply(this, arguments);
    }

    VHAOfferGeoTagActiveGroupDetailsListAppletPR.prototype.ShowUI = function () {
     SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR.superclass.ShowUI.apply(this, arguments);
		var jqGrid = this.GetGrid();
		jqGrid.jqGrid("setGridParam", {
			shrinkToFit: true
		});
		jqGrid.jqGrid('setColProp', 'Group_Code', {
			widthOrg: 120
		});
		jqGrid.jqGrid('setColProp', 'Group_Name', {
			widthOrg: 120
		});
		jqGrid.jqGrid('setColProp', 'Status_Cd', {
			widthOrg: 120
		});
		jqGrid.jqGrid('setColProp', 'Zip_Code', {
			widthOrg: 120
		});
		jqGrid.jqGrid('setGridWidth', 550);
    }

    VHAOfferGeoTagActiveGroupDetailsListAppletPR.prototype.BindData = function (bRefresh) {
     SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR.superclass.BindData.apply(this, arguments);
    }

    VHAOfferGeoTagActiveGroupDetailsListAppletPR.prototype.BindEvents = function () {
     SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR.superclass.BindEvents.apply(this, arguments);
    }

    VHAOfferGeoTagActiveGroupDetailsListAppletPR.prototype.EndLife = function () {
     SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR.superclass.EndLife.apply(this, arguments);
    }

    return VHAOfferGeoTagActiveGroupDetailsListAppletPR;
   }()
  );
  return "SiebelAppFacade.VHAOfferGeoTagActiveGroupDetailsListAppletPR";
 })
}
