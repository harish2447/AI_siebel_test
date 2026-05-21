if (typeof(SiebelAppFacade.CustomerQuotesListAppletPR) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.CustomerQuotesListAppletPR");
    define("siebel/custom/CustomerQuotesListAppletPR", ["siebel/jqgridrenderer"], function () {
        SiebelAppFacade.CustomerQuotesListAppletPR = (function () {
            function CustomerQuotesListAppletPR(pm) {
                SiebelAppFacade.CustomerQuotesListAppletPR.superclass.constructor.apply(this, arguments)
            }
            SiebelJS.Extend(CustomerQuotesListAppletPR, SiebelAppFacade.JQGridRenderer);
            CustomerQuotesListAppletPR.prototype.ShowUI = function () {
                SiebelAppFacade.CustomerQuotesListAppletPR.superclass.ShowUI.apply(this, arguments);
                if (SiebelApp.S_App.GetActiveView().GetName() == 'VHA SSJ Sales Calculator Search View'){
                    $('#s_'+SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ All Quote Order Applet'].GetFullId() + '_div').addClass('vha-customer-detail');
                    $('#s_'+SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ All Quote Order Applet'].GetFullId() + '_div').addClass('vha-search-icon');
                }else{
                    $('#s_'+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF SSJ Customer Quote Order Applet'].GetFullId() + '_div').addClass('vha-customer-detail');
                    $('#s_'+SiebelApp.S_App.GetActiveView().GetAppletMap()['VF SSJ Customer Quote Order Applet'].GetFullId() + '_div').addClass('vha-search-icon');
                }
				
				setTimeout(function () {
					if(SiebelApp.S_App.GetActiveView().GetApplet("VF SSJ Customer Quote Order Applet") != null){
					if(SiebelApp.S_App.GetActiveView().GetApplet("VF SSJ Customer Quote Order Applet").GetBusComp().GetRecordSet().length != 0)
					{
						$('div[aria-label="Quotes in Customer Account"]').find('.siebui-row-counter').append('<span class="activeAssetText" style="display:none"> active asset </span>');
					}
					else{
						if($('td[aria-roledescription="Quote Number"]').length != 1 )
						{
							$('div[aria-label="Quotes in Customer Account"]').find('div.ui-jqgrid-bdiv div').addClass('noRecordsFound');
							$('div[aria-label="Quotes in Customer Account"]').find('div.ui-jqgrid-bdiv div')[1].append('No records found');
						}
					}
					}
					if(SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ All Quote Order Applet") != null)
					{
					if(SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ All Quote Order Applet").GetBusComp().GetRecordSet().length != 0)
					{
						$('div[aria-label="Quotes in Customer Account"]').find('.siebui-row-counter').append('<span class="activeAssetText" style="display:none"> active asset </span>');
					}else{
						if($('td[aria-roledescription="Quote Number"]').length != 1 )
						{
							$('#s_'+SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ All Quote Order Applet'].GetFullId() + '_div').addClass('vha-SearchAllQuotes'); 
							$('.vha-SearchAllQuotes').find('div.ui-jqgrid-bdiv div').addClass('noRecordsFound');
							$('.vha-SearchAllQuotes').find('div.ui-jqgrid-bdiv div')[1].append('No records found');
						}
					}
					}
					
					//$('div[aria-label="Quotes in Customer Account"]').find('.ui-pg-table tbody tr')[1].prepend($('div[aria-label="Quotes in Customer Account"]').find('.siebui-row-counter').text());
			
					//$('div[aria-label="Quotes in Customer Account"]').find('.siebui-row-counter').css('display','none');
					//$('div[aria-label=" in Customer Quotes"]').find('.siebui-row-counter').append('<span class="activeAssetText" style="display:none"> active asset </span>');
					
					//$('div[aria-label=" in Customer Quotes"]').find('.ui-pg-table tbody tr')[1].prepend($('div[aria-label="aria-label=" in Customer Quotes""]').find('.siebui-row-counter').text());
					
						 
				 $('td[aria-roledescription="Attachment"] a').on('click',function(){
							setTimeout(function () {

								$('a[name="OrderFileName"]')[0].click();
								}, 1000);
							});			

					$('td[aria-roledescription="Attachment"]').on('click',function(){
							setTimeout(function () {

								$('a[name="OrderFileName"]')[0].click();
								}, 1000);
							});			
					
				 }, 1000);
				 
				 
				 
				 	$('td[aria-roledescription="Attachment"]').on('click',function(){
						setTimeout(function () {
							if(SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Quote Summary Attachment Applet").GetBusComp().GetRecordSet().length == 0)
							{
								$('div[aria-label=" in Customer Quotes"]').find('.noRecordsFound').text('');
								$('div[aria-label=" in Customer Quotes"]').find('div.ui-jqgrid-bdiv div').addClass('noRecordsFound');
								$('div[aria-label=" in Customer Quotes"]').find('div.ui-jqgrid-bdiv div')[1].append('No records found');
							}
								
						}, 1000);
					});
                
                /*var s;
                var btn_grp = $("#" + this.GetPM().Get("GetFullId")).find(".siebui-btn-grp-applet");
                s = btn_grp.find(".siebui-ctrl-btn");
                s.each(function () {
                    btn_grp.before($(this))
                })*/
            };
            return CustomerQuotesListAppletPR
        }
            ());
        return "SiebelAppFacade.CustomerQuotesListAppletPR"
    })
};
