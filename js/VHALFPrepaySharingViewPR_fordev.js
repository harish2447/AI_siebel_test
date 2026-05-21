if (typeof(SiebelAppFacade.VHALFPrepaySharingViewPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.VHALFPrepaySharingViewPR");
    define("siebel/custom/VHALFPrepaySharingViewPR", ["siebel/viewpr", "siebel/custom/VHASSJValidations"],
        function() {
            SiebelAppFacade.VHALFPrepaySharingViewPR = (function() {

                function VHALFPrepaySharingViewPR(pm) {
                    SiebelAppFacade.VHALFPrepaySharingViewPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(VHALFPrepaySharingViewPR, SiebelAppFacade.ViewPR);

                VHALFPrepaySharingViewPR.prototype.Init = function() {
                    SiebelAppFacade.VHALFPrepaySharingViewPR.superclass.Init.apply(this, arguments);
                }

                VHALFPrepaySharingViewPR.prototype.ShowUI = function() {
                    SiebelAppFacade.VHALFPrepaySharingViewPR.superclass.ShowUI.apply(this, arguments);
					let isExisting = SiebelApp.S_App.GetProfileAttr("ExistingCustomerFlag");
					let subsAppId= SiebelApp.S_App.GetActiveView().GetAppletMap()['VF SSJ Existing Subscriptions List Applet'].GetFullId();
					let minReqPrepayment = SiebelApp.S_App.GetActiveView().GetAppletMap()['VF SSJ Prepayment Header Applet'].GetBusComp().GetFieldValue('Required Min Prepayment Amount');
                    let orderLnAppId= SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Order Entry - Line Item List Applet TBUI - MPP'].GetFullId();
					//$("#"+orderLnAppId).hide();
					
					if(isExisting!="Y"){
					$("#"+subsAppId).hide();
					}
					$('div.siebui-applet-title:contains("Existing subscription")').parent().after(
					'<div class="ex-sub-msg">' +'<span class="vha-sfj-ex-sub-msg">' + '<span class="vha-ssj-info-pass"></span>' + 'Select any one service from list to join existing sharing group or select any unshared service to join with a new sharing group' +'</span>' +'</div>');
					
					if(minReqPrepayment==0){
					if($('h3.SFJHeading').text()=="Prepayments"){
						$('h3.SFJHeading').next('.vha-sfj-maincontainer').remove();
                        $('h3.SFJHeading').parent().append('<div class="ex-sub-msg">' +'<span class="vha-sfj-ex-sub-msg">' + '<span class="vha-ssj-info-pass"></span>' + 'No prepayment available.' +'</span>' +'</div>');
						}
					}
                }

                VHALFPrepaySharingViewPR.prototype.BindData = function(bRefresh) {
                    SiebelAppFacade.VHALFPrepaySharingViewPR.superclass.BindData.apply(this, arguments);
                }

                VHALFPrepaySharingViewPR.prototype.BindEvents = function() {
                    SiebelAppFacade.VHALFPrepaySharingViewPR.superclass.BindEvents.apply(this, arguments);

                }

                VHALFPrepaySharingViewPR.prototype.EndLife = function() {
                    SiebelAppFacade.VHALFPrepaySharingViewPR.superclass.EndLife.apply(this, arguments);
                }

                return VHALFPrepaySharingViewPR;
            }());
            return "SiebelAppFacade.VHALFPrepaySharingViewPR";
        })
}