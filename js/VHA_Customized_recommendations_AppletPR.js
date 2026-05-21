//Regenerate using:https://duncanford.github.io/prpm-code-generator/?prpm=PR&object=DesktopList&name=VHA_Customized_recommendations_Applet&userprops=&comments=Yes&logging=No
if (typeof(SiebelAppFacade.VHA_Customized_recommendations_AppletPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.VHA_Customized_recommendations_AppletPR");
    define("siebel/custom/VHA_Customized_recommendations_AppletPR", ["siebel/phyrenderer"],
        function() {
            SiebelAppFacade.VHA_Customized_recommendations_AppletPR = (function() {

                function VHA_Customized_recommendations_AppletPR(pm) {
                    SiebelAppFacade.VHA_Customized_recommendations_AppletPR.superclass.constructor.apply(this, arguments);
                }
                var sCurrentTab, sCurrentPage, itemsPerPage, deviceData, PlanData, tabRules;
				 var pendingUpdates = []; 							  
                SiebelJS.Extend(VHA_Customized_recommendations_AppletPR, SiebelAppFacade.PhysicalRenderer);
                VHA_Customized_recommendations_AppletPR.prototype.Init = function() {
                    // Init is called each time the object is initialised.
                    // Add code here that should happen before default processing
                    SiebelAppFacade.VHA_Customized_recommendations_AppletPR.superclass.Init.apply(this, arguments);
                    // Add code here that should happen after default processing
                    sCurrentTab = "tab1"
                    sCurrentPage = 1;
                    itemsPerPage = 3;
					//var pendingUpdates = [];
					let sTabTextCat="Mobile Phones";//Kovid Declared globally to pass Active tab value to CallStockWF
                    tabRules = {
                        "Mobile Phones": [{
                                category: "Voice",
                                SubCategory: "Plan",
                                childSection: "plan"
                            },
                            {
                                category: "Handset",
                                SubCategory: "Equipment",
                                childSection: "devices"
                            }
                        ],
                        "Tablets & MBB": [{
                                category: "MBB",
                                SubCategory: "Plan",
                                childSection: "plan"
                            },
                            {
                                category: "Tablet",
                                SubCategory: "Equipment",
                                childSection: "devices"
                            }
                        ],
                        "Add Ons": [{
                                category: "Mobile Add Ons",
                                SubCategory: "Voice Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Mobile Add Ons",
                                SubCategory: "MBB Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Device Add Ons",
                                SubCategory: "Handset Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Device Add Ons",
                                SubCategory: "Tablet Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Device Add Ons",
                                SubCategory: "Wearable Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Home Internet Add Ons",
                                SubCategory: "NBN Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Home Internet Add Ons",
                                SubCategory: "Vision Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Home Internet Add Ons",
                                SubCategory: "Opticomm Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Home Internet Add Ons",
                                SubCategory: "Fixed Wireless Add Ons",
                                childSection: "items"
                            }

                        ],
						"Add-ons": [{
                                category: "Mobile Add Ons",
                                SubCategory: "Voice Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Mobile Add Ons",
                                SubCategory: "MBB Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Device Add Ons",
                                SubCategory: "Handset Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Device Add Ons",
                                SubCategory: "Tablet Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Device Add Ons",
                                SubCategory: "Wearable Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Home Internet Add Ons",
                                SubCategory: "NBN Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Home Internet Add Ons",
                                SubCategory: "Vision Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Home Internet Add Ons",
                                SubCategory: "Opticomm Add Ons",
                                childSection: "items"
                            },
                            {
                                category: "Home Internet Add Ons",
                                SubCategory: "Fixed Wireless Add Ons",
                                childSection: "items"
                            }

                        ],
                        "Accessories": [{
                            category: "Accessory",
                            SubCategory: "Equipment",
                            childSection: "devices"
                        }],
                        "Wearables": [{
                            category: "Wearable",
                            SubCategory: "Equipment",
                            childSection: "devices"
                        }],
                        "Fixed plans & devices": [{
                                category: "NBN",
                                SubCategory: "Plan",
                                childSection: "plan"
                            },
                            {
                                category: "Fixed Wireless",
                                SubCategory: "Plan",
                                childSection: "plan"
                            },
                            {
                                category: "Vision",
                                SubCategory: "Plan",
                                childSection: "plan"
                            },
                            {
                                category: "Opticomm",
                                SubCategory: "Plan",
                                childSection: "plan"
                            },
                            {
                                category: "Modem",
                                SubCategory: "Equipment",
                                childSection: "devices"
                            }
                        ]

                    }

                }

                VHA_Customized_recommendations_AppletPR.prototype.ShowUI = function() {
                    // ShowUI is called when the object is initially laid out.
                    // Add code here that should happen before default processing

                    SiebelAppFacade.VHA_Customized_recommendations_AppletPR.superclass.ShowUI.apply(this, arguments);
                    // Add code here that should happen after default processing
                    //start-Remove this code once Cust recomm work started

                    //$(".vha-ign-CustRecomContent").addClass("vha-ign-forceHide");

                    $('#CustRecomContent').addClass('VHAIGNDisplayNone');
                    $(".plan-benefits-section img").css("transform", "rotate(180deg)");
                    $('.CustRecomchevron').addClass('ContentClosed');
                    $('#CustRecomContent').attr('data-recom', 'nottriggered'); // Add New service
                     $('<div class="sAddNewService"><div class="sInfoText">To customise Recommendations, please select another service to edit in the cart or add a new service</div><button id="vha-ign-add-new-serv" class="whitebutton ParagraphBody1">Add new service</button></div>').insertAfter('#CustRecomContent')
                    //End-Remove this code once Cust recomm work started
                    $(".vha-ign-parent-tab-link").click(function() {
                        sCurrentTab = $(this).data("tab");

                        sCurrentPage = 1;
                        $(".vha-ign-parent-tab-link").removeClass("active");
                        $(this).addClass("active");
                        $(".vha-ign-parent-content").removeClass("active");
                        $("#" + sCurrentTab).addClass("active");

                        var $firstSubTab = $('#' + sCurrentTab + ' .vha-ign-tab-link').removeClass('active').first().addClass('active');
                        var firstSubTabId = $firstSubTab.data('subtab')
                        $('#' + sCurrentTab + ' .vha-ign-tab').removeClass('active').first().addClass('active');
                        sTabTextCat = $firstSubTab.text();
                        showsubtabContent(firstSubTabId, sCurrentPage, sTabTextCat);
                    });
                    //subtab click
                    $(".vha-ign-tab-link").click(function() {
                        var sChildTab = $(this).data("subtab");
                        var parent = $(this).closest('.vha-ign-parent-content');
                        parent.find('.vha-ign-tab-link').removeClass('active');
                        $(this).addClass('active');
                        parent.find('.vha-ign-tab').removeClass('active');
                        parent.find('#' + sChildTab).addClass('active');
						if(parent.find('#' + sChildTab).find('.vha-ign-Tilecontainer .tile').length < 1){
							sCurrentPage = 1
							sTabTextCat = $(this).text(); //Kovid Removed var initialization
							showsubtabContent(sChildTab, sCurrentPage, sTabTextCat);
						}
                    });


                    //dhana plan-accordion
                    $(document).on("click", ".plan-accordion-icon", function() {
                        console.log("dhana");
                        var content = $(this).closest('.plan-benefits-header').next('.plan-info-value');
                        content.slideToggle(200);
                        $(this).toggleClass('rotated');
                        content.removeClass("displaynone");
                    });
					var HighPriority  =   (hardBundlesJson.PickAndMix).reduce((best,current) => current.SubscriptionPriority < best.SubscriptionPriority ? current : best)
					if(HighPriority!='' && HighPriority !== undefined){
						SiebelApp.S_App.sMSISDN = HighPriority.MSISDN;
						if(HighPriority.MSISDN == "Dummy")
						{
							
						}else{
								let MSISDNDetails =ExMSISDNDetail.find(M => M.MSISDN == (HighPriority.MSISDN));
								$('#CustRecomOne').addClass("vha-ign-forceHide").removeClass("vha-ign-forceHide");
								$('#btnCancelEditPlan').attr('data-id', HighPriority.MSISDN)
								$('#btnCancelEditPlan').attr('data-status', "MSISDNEditCart");
								var propositionName = MSISDNDetails.Proposition;
								
								var planName =$("#MSISDN-"+HighPriority.MSISDN).find('[data-type="RatePlan"]').attr('data-name');
		
								var EditPlanDeviceName = planName +" - "+ propositionName ;
								$('#EditPlanDeviceName').text(EditPlanDeviceName);
								$('#EditPlanName').text(HighPriority.MSISDN);
							 /*   $("#MSISDN-"+HighPriority.MSISDN).find('.MSISDNStatus').removeClass("vha-ign-forceHide");
							   $("#MSISDN-"+HighPriority.MSISDN).find('.MSISDNStatus img').addClass("vha-ign-forceHide");
							   $("#MSISDN-"+HighPriority.MSISDN).find('.MSISDNStatus').text("Currently editing");
							$("#MSISDN-"+HighPriority.MSISDN).find('.MSISDNStatus').addClass("SOrange"); 
							*/
							
							//VHAAppUtilities.ServiceStatus("Existing Service","Currently editing",HighPriority.MSISDN);
								$('#btnCancelEditPlan').off('click').on('click', function() {
								let divId = $(this).attr('data-id');
								let curStatus = $(this).attr('data-status');
								$('#CustRecomOne').addClass("vha-ign-forceHide");
								VHAAppUtilities.ServiceStatus("Existing Service", "remove", SiebelApp.S_App.sMSISDN);
								SiebelApp.S_App.sServiceId = null;
								$('#CustRecomContent').addClass('VHAIGNDisplayNone');
											$(".plan-benefits-section img").css("transform", "rotate(180deg)");
											$('.CustRecomchevron').addClass('ContentClosed');
											var HighPriority  =   (hardBundlesJson.PickAndMix).reduce((best,current) => current.SubscriptionPriority < best.SubscriptionPriority ? current : best)
											if(HighPriority!='' && HighPriority !== undefined){
												SiebelApp.S_App.sMSISDN = HighPriority.MSISDN;
												var sApplet = SiebelApp.S_App.GetActiveView().GetApplet('VHA Customized recommendations Applet');
												if(sApplet){
													sApplet.GetPModel().GetRenderer().CustomRecommBuild();
													$('#CustRecomContent').attr('data-recom', 'triggered-other');
												
												}
												
											}
								});	
						   }	
						//SiebelApp.S_App.sMSISDN = 'NewService';
                        this.CustomRecommBuild();
					}
					
                }
				function findParentCategory(data, category, subCategory){
				return Object.keys(data).find(parent=>
					data[parent].some(
						item=> item.category === category &&
						item.SubCategory === subCategory
						
						)
					 );
				}
				function pickAndMixNewTabResonse(sNewServCart){
					var isFromTab = 'All';
					let sPickPlan = sNewServCart[0].PlanItem;
					let sPickDev = sNewServCart[0].DeviceItem;
					if(sPickPlan.length >0){
						let sPlanSAMId = sPickPlan[0].SAMProductID;
						let getHardBundleNewServ = hardBundlesJson.PickAndMix.filter(sItem => sItem.MSISDN == "Dummy");
						if(getHardBundleNewServ.length>0){
							let sGetProdRecord=getHardBundleNewServ[0].PickAndMixDetails.filter(sItem=> sItem.SAM_Product_ID == sPlanSAMId)
								if(sGetProdRecord.length >0){
									let sCategory = sGetProdRecord[0].Category
									let sSubCategory = sGetProdRecord[0].SubCategory;
									isFromTab = findParentCategory(tabRules, sCategory, sSubCategory);
									
								}
						}
					}else if(sPickDev.length >0){
						
					}
					return isFromTab;
					
				}
				VHA_Customized_recommendations_AppletPR.prototype.CustomServiceTypeDefault = function() {
					if(SiebelApp.S_App.sMSISDN == "NewService"){
						var isFoundInCart = false;
						let sNewServCart = '';
						if(cartJSON != '' && cartJSON.bundles[0].Bundle[0].services != undefined){
							console.log('coming')
							sNewServCart = cartJSON.bundles[0].Bundle[0].services;
							sNewServCart = sNewServCart.filter(sItem => sItem.MSISDN == "New Service")
							isFoundInCart = sNewServCart.length >0;
						}
						if(!isFoundInCart){
							$('.vha-ign-parent-tab-link').removeClass('hide').removeClass('active');
							$('.vha-ign-parent-tab-link:first-child').addClass('active');
							$('.vha-ign-parent-content').removeClass('active')
							$('#ParentTab1').addClass('active')
							$('.vha-ign-tabs .vha-ign-tab-link.active').removeClass('active');
							$('.vha-ign-tabs .vha-ign-tab-link:first-child').addClass('active');
							$('.vha-ign-tab-content .vha-ign-tab.active').removeClass('active');
							$('.vha-ign-tab-content .vha-ign-tab:first-child').addClass('active')
						}else{
							let isFromTab = pickAndMixNewTabResonse(sNewServCart);
							if(isFromTab == "Mobile Phones" || isFromTab == "Tablets & MBB"){
								let stab = 'tab1';
								$('.vha-ign-parent-content').removeClass('active')
								$('.vha-ign-tab-links .vha-ign-tab-link').removeClass('active');
								$('.vha-ign-tab-content .vha-ign-tab').removeClass('active')
								$('#'+stab).addClass('active');
								$('[data-subtab="'+stab+'"').addClass('active')
								$('[data-subtab="'+stab+'"').parents('.vha-ign-parent-content').addClass('active')
								var sParentId = $('[data-subtab="'+stab+'"').parents('.vha-ign-parent-content').attr('id')
								$('[data-tab="'+sParentId +'"]').removeClass('hide').addClass('active')
								$('[data-tab="'+sParentId +'"]').siblings().removeClass('active').addClass('hide')
							}else if(isFromTab == "Fixed plans & devices"){
								let stab = 'Fixtab1';
								$('.vha-ign-parent-content').removeClass('active')
								$('.vha-ign-tab-links .vha-ign-tab-link').removeClass('active');
								$('.vha-ign-tab-content .vha-ign-tab').removeClass('active')
								$('#'+stab).addClass('active');
								$('[data-subtab="'+stab+'"').addClass('active')
								$('[data-subtab="'+stab+'"').parents('.vha-ign-parent-content').addClass('active')
								var sParentId = $('[data-subtab="'+stab+'"').parents('.vha-ign-parent-content').attr('id')
								$('[data-tab="'+sParentId +'"]').removeClass('hide').addClass('active')
								$('[data-tab="'+sParentId +'"]').siblings().removeClass('active').addClass('hide')
							}else{
								$('.vha-ign-parent-tab-link').removeClass('hide').removeClass('active');
							$('.vha-ign-parent-tab-link:first-child').addClass('active');
							$('.vha-ign-parent-content').removeClass('active')
							$('#ParentTab1').addClass('active')
							$('.vha-ign-tabs .vha-ign-tab-link.active').removeClass('active');
							$('.vha-ign-tabs .vha-ign-tab-link:first-child').addClass('active');
							$('.vha-ign-tab-content .vha-ign-tab.active').removeClass('active');
							$('.vha-ign-tab-content .vha-ign-tab:first-child').addClass('active')
							}
						}
					}
					else{
					var HighPriority  =   (hardBundlesJson.PickAndMix).reduce((best,current) => current.SubscriptionPriority < best.SubscriptionPriority ? current : best);
					let MSISDNDetails =ExMSISDNDetail.find(M => M.MSISDN == (SiebelApp.S_App.sMSISDN));
					var ServiceType = MSISDNDetails.SiebelProdType;
					
				if(ServiceType == "MBB" || ServiceType =="Tablet"){
								 let sMBB = 'tab2';
								$('.vha-ign-parent-content').removeClass('active')
								$('.vha-ign-tab-links .vha-ign-tab-link').removeClass('active');
								$('.vha-ign-tab-content .vha-ign-tab').removeClass('active')
								$('#'+sMBB).addClass('active');
								$('[data-subtab="'+sMBB+'"').addClass('active')
								$('[data-subtab="'+sMBB+'"').parents('.vha-ign-parent-content').addClass('active')
								var sParentId = $('[data-subtab="'+sMBB+'"').parents('.vha-ign-parent-content').attr('id')
								$('[data-tab="'+sParentId +'"]').removeClass('hide').addClass('active')
								$('[data-tab="'+sParentId +'"]').siblings().removeClass('active').addClass('hide')
								
							}else if(ServiceType == "NBN" || ServiceType == "Fixed Wireless" || ServiceType == "Vision" || ServiceType == "Opticomm" || ServiceType == "Modem" || ServiceType == "NBN Only" ||  ServiceType == "FWA"){
								let stab = 'Fixtab1';
								$('.vha-ign-parent-content').removeClass('active')
								$('.vha-ign-tab-links .vha-ign-tab-link').removeClass('active');
								$('.vha-ign-tab-content .vha-ign-tab').removeClass('active')
								$('#'+stab).addClass('active');
								$('[data-subtab="'+stab+'"').addClass('active')
								$('[data-subtab="'+stab+'"').parents('.vha-ign-parent-content').addClass('active')
								var sParentId = $('[data-subtab="'+stab+'"').parents('.vha-ign-parent-content').attr('id')
								$('[data-tab="'+sParentId +'"]').removeClass('hide').addClass('active')
								$('[data-tab="'+sParentId +'"]').siblings().removeClass('active').addClass('hide')
								
							}
							else if(ServiceType == "Voice" || ServiceType == "Handset" ){
								let stab = 'tab1';
								$('.vha-ign-parent-content').removeClass('active')
								$('.vha-ign-tab-links .vha-ign-tab-link').removeClass('active');
								$('.vha-ign-tab-content .vha-ign-tab').removeClass('active')
								$('#'+stab).addClass('active');
								$('[data-subtab="'+stab+'"').addClass('active')
								$('[data-subtab="'+stab+'"').parents('.vha-ign-parent-content').addClass('active')
								var sParentId = $('[data-subtab="'+stab+'"').parents('.vha-ign-parent-content').attr('id')
								$('[data-tab="'+sParentId +'"]').removeClass('hide').addClass('active')
								$('[data-tab="'+sParentId +'"]').siblings().removeClass('active').addClass('hide')
								
							}
					}
			}
                VHA_Customized_recommendations_AppletPR.prototype.CustomRecommBuild = function() {
					$('#CustRecomContent').find('.vha-ign-Tilecontainer').find('.tile').remove(); // Lakshmi 08/01/2026 - Remove Previous tiles
					this.CustomServiceTypeDefault();
					//Shital-06-01-2026-Start
					// --- NEW SERVICE ONLY: ensure we have a service Id and PM shell ---
					if (SiebelApp.S_App.sMSISDN === 'NewService' && SiebelApp.S_App.sServiceId) {
					  ensurePickAndMixServiceShellById(SiebelApp.S_App.sServiceId);
					}
					//Shital-06-01-2026-end
                    $('.vha-ign-tab.active').each(function() {
                        var SubTabId = $(this).attr('id');
                        var sTabText = $(this).parents('.vha-ign-tabs').find('.vha-ign-tab-link.active').text();
                        showsubtabContent(SubTabId, 1, sTabText);
                    })
                    $('#CustRecomContent').attr('data-recom', 'triggered') // Add New service
					
                    $('.vha-ign-AddOtherDeviceSection button').click(function(e) {
                        var sClickedSection = 'Plan';
                        var sSectionName = $(this).parents('.vha-ign-parent-content.active').find('.vha-ign-tab-link.active').text();
                        var sTabName = $(this).parents('.vha-ign-parent-content.active').find('.vha-ign-tab-link.active').data('subtab');
                        if ($(this).hasClass('vha-section-other-device')) {
                            sClickedSection = 'Devices';
                        }
                        if ($(this).parent().find('.sFindOtherDev').length < 1) {
                            var sDynHTML = '<div class="sFindOtherDev"><div class="sDropDown"><span>Reason to find other offer</span><select class="sReasDrpDwn"><option></option><option>Offers not applicable to CX context</option><option>Top 4 offers not relevant</option><option>Lack of context around offer</option><option>Other</option></select></div><div class="sSearchBox"><span>Search other offers</span><input class="sSearchTxtBox" type = "text"/><span class="sSearchIcon"></span></div></div>'

                            $(this).parent('.vha-ign-AddOtherDeviceSection').append(sDynHTML);
                            $(this).hide();
                            $(this).parent('.vha-ign-AddOtherDeviceSection').find('.sSearchBox').hide()
                            $(this).parent('.vha-ign-AddOtherDeviceSection').find('.sFindOtherDev select').change(function() {
                                var sValue = $(this).val();
                                if (sValue != '') {
                                    $(this).parents('.sFindOtherDev').find('.sSearchBox').show();
                                }
                            })
                            $(this).parent('.vha-ign-AddOtherDeviceSection').find('.sFindOtherDev .sSearchIcon').click(function() {
                                var sSearchVal = $(this).siblings('.sSearchTxtBox').val();
                                if (sSearchVal != '' && sSearchVal !== undefined) {
                                    console.log('trigger devices logic');
                                    showsubtabContent(sTabName, 1, sSectionName, sClickedSection, sSearchVal);
                                }


                            })
                        } else {
                            $(this).hide();
                            $(this).siblings('.sFindOtherDev').show();
                        }
                        /*var SubTabId = $(this).parents('.vha-ign-parent-content.active').find('.vha-ign-tab-link.active').data('subtab');
			var sTabText = $(this).parents('.vha-ign-parent-content.active').find('.vha-ign-tab-link.active').text()
			showsubtabContent(SubTabId,1, sTabText);*/
                    });
					
					
					
                }

                VHA_Customized_recommendations_AppletPR.prototype.BindData = function(bRefresh) {
                    // BindData is called each time the data set changes.
                    // This is where you'll bind that data to user interface elements you might have created in ShowUI
                    // Add code here that should happen before default processing
                    SiebelAppFacade.VHA_Customized_recommendations_AppletPR.superclass.BindData.apply(this, arguments);
                    // Add code here that should happen after default processing
                }

                VHA_Customized_recommendations_AppletPR.prototype.BindEvents = function() {
                    // BindEvents is where we add UI event processing.
                    // Add code here that should happen before default processing
                    SiebelAppFacade.VHA_Customized_recommendations_AppletPR.superclass.BindEvents.apply(this, arguments);
                    // Add code here that should happen after default processing
                    $('.CustRecomchevron').click(function() {
						SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").SetFieldValue("PickAndMix", "true"); //added for 4582
                        SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").WriteRecord();
                        $('#CustRecomContent').toggleClass('VHAIGNDisplayNone');
						if($('#CustRecomContent').hasClass('VHAIGNDisplayNone')){
                        $('.CustRecomchevron').addClass('ContentClosed');
						}else{
							$('.CustRecomchevron').removeClass('ContentClosed');
						}
						if(SiebelApp.S_App.sMSISDN != 'NewService' && SiebelApp.S_App.sMSISDN != ''){
						VHAAppUtilities.ServiceStatus("Existing Service","Currently editing",SiebelApp.S_App.sMSISDN);
						}
						//Kovid Added stock check during load
						sTabTextCat="Mobile Phones";
						const sProductIds = getVisibleProductCodes();
					    let postcode="";
					    callStockCheckWorkflow(postcode,sProductIds);
                    })
                    var that = this;
                    $('#CustRecomContent+.sAddNewService button').click(function(e) {
						
						 const newServiceId = "QLI-" + Math.floor(1000 + Math.random() * 9000);
						  setNewServiceContext(newServiceId);          // <-- centralized
						  $('#CustRecomOne').addClass("vha-ign-forceHide");
						  ensurePickAndMixServiceShellById(newServiceId);
						  that.CustomRecommBuild();
						  $('#CustRecomContent').removeClass('VHAIGNDisplayNone');

						/*const newServiceId = "QLI-" + Math.floor(1000 + Math.random() * 9000);
						SiebelApp.S_App.sServiceId = newServiceId;     // service key for tiles
						SiebelApp.S_App.sMSISDN    = 'NewService';     // UI flag only
						$('#CustRecomOne').addClass("vha-ign-forceHide");
						ensurePickAndMixServiceShellById(newServiceId); // create service shell in Pick & Mix (single bundle)
						that.CustomRecommBuild();
						$('#CustRecomContent').removeClass('VHAIGNDisplayNone'); */

                        /*SiebelApp.S_App.sMSISDN = 'NewService';
						$('#CustRecomOne').addClass("vha-ign-forceHide");
                        that.CustomRecommBuild();
						$('#CustRecomContent').removeClass('VHAIGNDisplayNone');*/
                    })
                    //Marvin: Added for JSON
                     $(document).off("click", ".vha-ign-Tilecontainer").on("click", ".vha-ign-Tilecontainer", function(event) {
                        const tile = event.target.closest(".tile");
                        if (tile) {
                            const selectBtn = tile.querySelector(".select-btn");
                            const niBtn = tile.querySelector(".not-interested-btn");
							if (event.target.classList.contains("select-btn")) {

							  if (event.target.classList.contains("selected")) {
								// Deselect
								event.target.classList.remove("selected");
								event.target.style.backgroundColor = "#fff";
								event.target.textContent = "Select";
								// remove + cleanup (service, bundle as needed)
								removeItemFromPickAndMix(cartJSON, tile);
								$(".vha-ign-UpdateCart").prop("disabled", true);
								$("#vha-msg-ln").removeClass("vha-ign-forceHide").addClass("vha-ign-forceHide");
								//navya-08/01/2026-4492 start
								markTileChanged(tile, 'deselect');
								//navya-08/01/2026-4492 end
							  } else {
								// Select
								var sTileSelect = "Select";
								    if (tile.classList.contains("plan-tile")) {
									  enforceSinglePlanSelection(tile);
									}
								event.target.classList.add("selected");
								event.target.style.backgroundColor = "#F0F2F5";
								event.target.textContent = "Selected";
								// remove stale opposite state, then add/update
								removeItemFromPickAndMix(cartJSON, tile);
								buildCartJSON(tile, (hardBundlesJson ? hardBundlesJson.PickAndMix : []), sTileSelect);
								// set item Action at item level
								//updateItemActionInPickAndMix(cartJSON, tile, "Select");
								// Deselect NI if active
								if (niBtn){
								  niBtn.classList.remove("selected");
								  niBtn.style.backgroundColor = "#fff";
								  niBtn.textContent = "Not Interested";
								}
								$(".vha-ign-UpdateCart").prop("disabled", false);
								$("#vha-msg-ln").removeClass("vha-ign-forceHide").addClass("vha-ign-forceHide");
								//navya-08/01/2026-4492 start
								markTileChanged(tile, 'select');
								//navya-08/01/2026-4492 end
							  }

							}
							if (event.target.classList.contains("not-interested-btn")) {

							  if (niBtn && niBtn.classList.contains("selected")) {
								// Deselect NI
								niBtn.classList.remove("selected");
								niBtn.style.backgroundColor = "#fff";
								niBtn.textContent = "Not Interested";
								// remove + cleanup
								removeItemFromPickAndMix(cartJSON, tile);
							  } else {
								// Select NI — add item and mark as NotInterested
								if (niBtn){
								  niBtn.classList.add("selected");
								  niBtn.style.backgroundColor = "#F0F2F5";
								  niBtn.textContent = "Not Interested";
								}
								// Deselect Select if active
								if (selectBtn){
								  selectBtn.classList.remove("selected");
								  selectBtn.style.backgroundColor = "#fff";
								  selectBtn.textContent = "Select";
								}
								// Add/update item with Action="NotInterested"
								updateItemActionInPickAndMix(cartJSON, tile, "Not Interested");
								//navya-08/01/2026-4492 start
									markTileChanged(tile, 'not-interested');
								//navya-08/01/2026-4492 start
								// Optional: keep buildCartJSON NI branch (we do not call it here to avoid duplicates)
																																							 
							  }
							}
							if(event.target.id== "chevronimg"){
								$(event.target).parents('.sCustomBenifits').toggleClass('toggleOpen');
							}
                        }
                    });
					
                    $(".vha-ign-parent-tab-link").click(function() {
                        sCurrentTab = $(this).data("tab");
                        sCurrentPage = 1;
                        $(".vha-ign-parent-tab-link").removeClass("active");
                        $(this).addClass("active");
                        $(".vha-ign-parent-content").removeClass("active");
                        $("#" + sCurrentTab).addClass("active");

                        var $firstSubTab = $('#' + sCurrentTab + ' .vha-ign-tab-link').removeClass('active').first().addClass('active');
                        var firstSubTabId = $firstSubTab.data('subtab')
                        $('#' + sCurrentTab + ' .vha-ign-tab').removeClass('active').first().addClass('active');
                        sTabTextCat = $firstSubTab.text(); //Kovid Removed var initialization
                        showsubtabContent(firstSubTabId, sCurrentPage, sTabTextCat);
                    });
                    //subtab click
                    $(".vha-ign-tab-link").click(function() {
                        var sChildTab = $(this).data("subtab");
                        var parent = $(this).closest('.vha-ign-parent-content');
                        parent.find('.vha-ign-tab-link').removeClass('active');
                        $(this).addClass('active');
                        parent.find('.vha-ign-tab').removeClass('active');
                        parent.find('#' + sChildTab).addClass('active');
                       
						if(parent.find('#' + sChildTab).find('.vha-ign-Tilecontainer .tile').length < 1){
							 sTabTextCat = $(this).text(); //Kovid Removed var initialization
							showsubtabContent(sChildTab, 1, sTabTextCat);
						}
                    });

                    /*$('.vha-ign-tab.active').each(function(){
                    	var SubTabId = $(this).attr('id');
                    	var sTabText = $(this).parents('.vha-ign-tabs').find('.vha-ign-tab-link.active').text();
                    	showsubtabContent(SubTabId,1, sTabText);

                    });*/
						
					//Kovid Added for stock check postal code
					$("#Postcode").on("input", function () {
					  if ($(this).data("ui-autocomplete")) return;

				    $(this).autocomplete({
					minLength: 4,
					source: function (request, response) {
						try {
							var inputVal = request.term;
							var isNumeric = /^\d+$/.test(inputVal);

							var ser = SiebelApp.S_App.GetService("Workflow Process Manager");
							var Inputs = SiebelApp.S_App.NewPropertySet();
							Inputs.SetProperty("ProcessName", "VHA SSJ PostCode Check Process");

							if (isNumeric) {
								Inputs.SetProperty("PostCode", inputVal);
								Inputs.SetProperty("SubUrb", "");
							} else {
								Inputs.SetProperty("PostCode", "");
								Inputs.SetProperty("SubUrb", inputVal);
							}

							var Output = ser.InvokeMethod("RunProcess", Inputs);
							let data = Output.GetChildByType("ResultSet").childArray[0].childArray[0].childArray;
							let suggestions = [];

							data.forEach(function (item) {
								let props = item.propArray;
								let suburb = props["Suburb"] || "";
								let postcode = props["Postcode"] || "";
								let state = props["State"] || "";

								let label = `${suburb}, ${postcode}, ${state}`;
								suggestions.push({
									label: label,
									value: label,
									type: "PostalCodeSearch",
								});
							});

							response(suggestions);
						} catch (e) {
							
					       //alert unbale to search 
						}
					},
					select: function (event, ui) {
						
						console.log("Selected:", ui.item);
						let labelParts = ui.item.label.split(","); // ["ROSSGOLE", " 2336", " NSW"]
						let postcode = labelParts.length >= 2 ? labelParts[1].trim() : "";
						console.log("Extracted Postcode:", postcode);
						const sProductIds = getVisibleProductCodes();
						callStockCheckWorkflow(postcode,sProductIds);
					},
				});
			});
			
				//Kovid: Added for stock check dropdown change
					document.addEventListener("change", function (event) {
					  if (event.target && event.target.classList.contains("devicedrpdwn")) {
						const selectedValue = event.target.value;
						const dropdownElement = event.target;
						const tile = event.target.closest(".tile");
						const selectBtn = tile.querySelector(".select-btn");
						if (selectedValue) {
						  event.target.classList.add("selected");
						} else {
						  event.target.classList.remove("selected");
						}

						handlePMDropdownChange(event.target, event);
						capturePMDropdownChange(dropdownElement, selectedValue);
						const sProductIds = getVisibleProductCodes();
						let postcode = ""; // You can update this dynamically if needed
						callStockCheckWorkflow(postcode, sProductIds);
						if ($(selectBtn).hasClass("selected")){//Updated code
							updateJsonDropdowns(cartJSON, pendingUpdates);
						}
						//navya-08/01/2026-4492 start
						// --- ADD: track dropdown change for preselected tile ---
						try {
						  const tile = dropdownElement.closest(".tile");
						  const preSel = String(tile?.getAttribute('data-preselected') || '') === 'true';
						  if (tile && preSel) {
							const ddValues = {};
							tile.querySelectorAll('select').forEach(dd => {
							  ddValues[dd.id || dd.name || 'option'] = dd.value;
							});
							const newSKU = tile.getAttribute('data-product-id') || '';
							markTileChanged(tile, 'dropdown-change', { dropdowns: ddValues, newSKU: newSKU });
						  }
						} catch (e) {
						  console.error('Dropdown change tracking failed:', e);
						}
						// ------------------------------------------------------
						//navya-08/01/2026-4492 end
						  }
					});
                } //End of BindEvents 
				//navya-08/01/2026-4492 start
				
					window.PickMixChangeState = window.PickMixChangeState || { bySvc: {} };

					function getCurrentSvcKey() {
					  try {
						if (SiebelApp.S_App?.sMSISDN === 'NewService' && SiebelApp.S_App?.sServiceId) {
						  return SiebelApp.S_App.sServiceId; // QLI-#### for new service tiles
						}
						return SiebelApp.S_App?.sMSISDN || '';
					  } catch (e) {
						return '';
					  }
					}
					function maybeReEnableUpdateButton() {
					  try {
						if (SiebelApp.S_App?.HardBundlePopupDisabledUpdateButton) {
						  $('.vha-ign-UpdateCart').prop('disabled', false);
						  SiebelApp.S_App.HardBundlePopupDisabledUpdateButton = false;
						}
					  } catch (e) {}
					}

				
					function getHardBundleBaselineForCurrentService() {
					  const out = [];
					  try {
						const svcKey = getCurrentSvcKey();
						const bundles = (cartJSON?.bundles?.[0]?.Bundle) || [];
						const hard = bundles.find(b => b && b.BundleCategory === 'HardBundle');
						if (!hard) return out;

						hard.services.forEach(svc => {
						  const isNewFlow = (SiebelApp.S_App?.sMSISDN === 'NewService' && SiebelApp.S_App?.sServiceId);
						  const match =
							isNewFlow ? (svc?.Id === svcKey && (svc?.MSISDN === 'New Service' || svc?.MSISDN === 'Dummy'))
									  : (String(svc?.MSISDN || '') === String(svcKey));
						  if (!match) return;

						  [['PlanItem','Plan'], ['DeviceItem','Device'], ['SDItem','Secondary'], ['AccItem','Accessory']].forEach(([key]) => {
							const arr = Array.isArray(svc[key]) ? svc[key] : [];
							arr.forEach(it => {
							  out.push({
								type: key,
								label: String(it?.Name || it?.Label || '').trim(),
								bundleName: String(it?.ItmBundleName || '').trim(),
								samProdId: String(it?.SAMProductID || '').trim(),
								itemCode: String(it?.Item_Code || '').trim()
							  });
							});
						  });
						});
					  } catch (e) {
						console.error('getHardBundleBaselineForCurrentService error:', e);
					  }
					  return out;
					}
					function markTileChanged(tile, changeKind, extra) {
					  try {
						if (!tile) return;
						const preSel = String(tile.getAttribute('data-preselected') || '') === 'true';
						const svcKey = tile.getAttribute('data-svc-key') || tile.getAttribute('data-msisdn') || getCurrentSvcKey();
						if (!svcKey || !preSel) return; // only track changes for preselected tiles

						const bundleName = String(tile.getAttribute('data-src-bundle') || '').trim();
						const category   = String(tile.getAttribute('data-category') || '').trim();
						const samProdId  = String(tile.getAttribute('data-samprod-id') || '').trim();
						const itemCode   = String(tile.getAttribute('data-product-id') || '').trim();
						const label      = (category.toLowerCase() === 'voice' ||
											['NBN','MBB','Fixed Wireless','Vision','Opticomm'].includes(category))
										   ? (tile.querySelector('.plan-name')?.textContent || '').trim()
										   : (tile.querySelector('.device')?.textContent || '').trim();

						const baseline = getHardBundleBaselineForCurrentService().find(b =>
						  b.bundleName === bundleName &&
						  (b.samProdId ? (b.samProdId === samProdId) : true) &&
						  (b.itemCode  ? (b.itemCode  === itemCode ) : true) &&
						  (b.label ? (b.label === label) : true)
						) || null;

						const record = {
						  changeKind,
						  label,
						  category,
						  bundleName,
						  newState: { samProdId, itemCode },
						  oldState: baseline ? { samProdId: baseline.samProdId, itemCode: baseline.itemCode } : null,
						  extra: extra || null,
						  ts: Date.now()
						};

						const store = window.PickMixChangeState;
						store.bySvc[svcKey] = store.bySvc[svcKey] || { changed: false, changes: [] };
						store.bySvc[svcKey].changed = true;
						store.bySvc[svcKey].changes.push(record);

						// If Update Cart was disabled by popup Close, re-enable when user changes anything
						maybeReEnableUpdateButton();
					  } catch (e) {
						console.error('markTileChanged error:', e);
					  }
					}
					//navya-08/01/2026-4492 end
                function renderTiles(SubTabId, page, sectionClass, dataSource, sCatType, sPickAndMixSKUData, sMSISDN, sPreSelectedData) {
                    const start = (page - 1) * itemsPerPage;
                    const end = Math.min(start + itemsPerPage, dataSource.length);
                    var tiles = dataSource.slice(start, end);
                    var $container = $('#' + SubTabId + ' .' + sectionClass)
                    $container.empty();
					if(dataSource.length < 1){
						$container.addClass('NoItems');
						$container.append("<div class='noItemsMsg'>No recommendations available. We couldn't find any recommendations for this customer in this section based on the selections.</div>");
					}else{
						$container.removeClass('NoItems');
					}
					//Kovid Added to get MSISDN details
					/*let pickMixMSISDN =(hardBundlesJson.PickAndMix).find(M => M.MSISDN == sMSISDN);*/
					
					var pickMixArray = (hardBundlesJson && Array.isArray(hardBundlesJson.PickAndMix)) ? hardBundlesJson.PickAndMix : [];
					var pickMixMSISDN = pickMixArray.find(function(M){ return M.MSISDN == sMSISDN; }) || null;

					// Service key for tiles (Id for new service, else MSISDN)
					//var sSvcKey = (SiebelApp.S_App.sServiceId ? SiebelApp.S_App.sServiceId : sMSISDN);
					
					// If we aren't in "NewService" flow, make sure sServiceId is cleared
					clearServiceContextIfNotNew();

					// Tile service key: Id for new service, else MSISDN
					var sSvcKey = currentServiceKey(sMSISDN);

                    $.each(tiles, function(_, prod) {
                        //$container.append('<div class="tile"><strong>'+prod.name+'</strong><br>'+prod.price+'</div>');
                        if (sCatType == "Plan") {
                            let infoList = Array.isArray(prod.info) ? prod.info : [];
                            //Dhana
                            //let benefitsList=Array.isArray(prod.Benefits) ? prod.Benefits : ["This is dummy static Benifit"];
							let sDownloadSpeed = prod.SSJ_Data_Entitlement;
							let sDownSpeedType = 'GB';
							
							if(sDownloadSpeed !== "" && sDownloadSpeed !== undefined){
								let sDownloadSpeedIndex = sDownloadSpeed.indexOf('Mbps');
							if(sDownloadSpeedIndex == -1){
								sDownloadSpeedIndex = sDownloadSpeed.indexOf('GB');
							}
							if(sDownloadSpeedIndex > -1){
								var sLength = sDownloadSpeed.length;
								sDownSpeedType = sDownloadSpeed.slice(sDownloadSpeedIndex, sLength);
								sDownloadSpeed = sDownloadSpeed.slice(0,sDownloadSpeedIndex);
								
								
							}
							}
							if(prod.Category == "NBN" || prod.Category == "Fixed Wireless" || prod.Category == "Vision"|| prod.Category == "Opticomm"){
								sDownloadSpeed = prod.SSJ_Download_Speed;
								let sDownloadSpeedIndex = sDownloadSpeed.indexOf('Mbps');
								sDownSpeedType = '';
								if(sDownloadSpeedIndex == -1){
								sDownloadSpeedIndex = sDownloadSpeed.indexOf('GB');
								}
								if(sDownloadSpeedIndex > -1){
								var sLength = sDownloadSpeed.length;
								sDownSpeedType = sDownloadSpeed.slice(sDownloadSpeedIndex, sLength);
								sDownloadSpeed = sDownloadSpeed.slice(0,sDownloadSpeedIndex);
								}
							}
							
                            let benefitsList = (prod.Benefits.length > 0 ? prod.Benefits.split('|').filter(i => i && i.trim() !== '').map(i => i.trim()) : []);
							var isSelected = false;
							let sBtnAction = '';
							let selectedRecord = [];
							if(sPreSelectedData != false){
								selectedRecord = sPreSelectedData.filter(sItem => (sItem.SAMProductID == prod.SAM_Product_ID) && (sItem.ItmBundleName == prod.BundleName));
								isSelected = selectedRecord.length >0;
								if(isSelected){
									sBtnAction = selectedRecord[0].Action;
									
								}
							}
							//Preety-07-01-2026-start
							var originalPricePlan = parseFloat(prod.SSJ_Price || 0).toFixed(2);
							var discountPricePlan = Math.max(0,parseFloat(prod.SSJ_Price || 0) - parseFloat(prod.Discount_RewardValue || 0)).toFixed(2);
							if(originalPricePlan == discountPricePlan){
								var planPrice = `
								<span class="discount-price plan-info-label"><span class="dol-sign">$</span><span class="disc-pri">${discountPricePlan}</span></span>
								<span class="per-month-label plan-info-value">Per Month</span>
								`;
							}else{
								var planPrice = `
								<span class="original-price">$${originalPricePlan}</span>
								<span class="discount-price plan-info-label"><span class="dol-sign">$</span><span class="disc-pri">${discountPricePlan}</span></span>
								<span class="per-month-label plan-info-value">Per Month</span>
								`;
							}
							//Preety-07-01-26-end
							
                            $container.append(`<div class="tile plan-tile"
												 data-msisdn="${sMSISDN}"
												 data-svc-key="${sSvcKey}"
												 data-category="${prod.Category || ''}"
												 data-samprod-id="${prod.SAM_Product_ID || ''}"
												 data-src-bundle="${(prod.BundleName || '').trim()}"
												 data-sub-priority="${(pickMixMSISDN && pickMixMSISDN.SubscriptionPriority) ? pickMixMSISDN.SubscriptionPriority : ''}"
												 data-preselected="${isSelected}">

			<div class="plan-top">
				<div class ="plan-left">
                ${(prod.Category == "Mobile Add Ons" || prod.Category == "Device Add Ons" || prod.Category == "Home Internet Add Ons") && sDownloadSpeed ? `<div class= "brand plan-info-label"> ${sDownloadSpeed || ''}</div><span class="sSpeedType">${sDownSpeedType}</span>`: " "  }
				<!--Dhana-->
				${prod.Category == "Voice" || prod.Category == "MBB" || prod.Category == "NBN" || prod.Category == "Fixed Wireless" || prod.Category == "Vision" || prod.Category == "Opticomm" ? `<div class= "brand plan-info-label"> ${sDownloadSpeed ? sDownloadSpeed:"0"}</div><span class="sSpeedType">${sDownSpeedType}</span>  `: ""}
                </div>
				<div class="tile-divider"></div>
				<div class="plan-right">
					<div class="price-block">
					<!--Dhana  strike value-->
					${planPrice}
					</div>
				</div>
			</div>
			<div class="plan-name">
			${prod.Label || ''}
			</div>
			<div class="plan-info-main">
			<ul class="plan-info">
			${renderPlanDetails(prod)}
			  </ul>
			  <hr>
			  <div class="plan-benefits-section">
			  <div class="plan-benefits-header"><span>Benefits</span><span class="accordion-icon"><img src="images/custom/vha-ign-expaneded_24_24.svg" class="plan-accordion-icon"></span></div>
			  <ul class="benefits plan-info-value displaynone">
				${benefitsList.map(b => `<li>${b}</li>`).join('')}
			  </ul>
			  </div>
			  <hr>
			  <div class="tile-actions row">
					<button class="select-btn ${(sBtnAction == 'Select' ? 'selected':'')}" ${(sBtnAction == 'Select' ? 'style="background-color:#F0F2F5"':'')}>${(sBtnAction == 'Select'? 'Selected': 'Select')}</button>
					<button class="not-interested-btn ${(sBtnAction == 'Not Interested' ? 'selected':'')}" ${(sBtnAction == 'Not Interested' ? 'style="background-color:#F0F2F5"':'')}>Not Interested</button>
			  </div>
			  <!--Dhana commeneted below - below links are nice to have, no need to add now-->
			  <div class="plan-links">
					<a href="#" class="plan-link">Critical Information Summary</a>
					<a href="#" class="plan-link">Rates and Charges</a>
			  </div>
			  </div>	
		</div>`);
                        } else {
		//navya-08/01/2026-4492 start											
// --- STRICT PRESELECTED MATCH (devices/wearables/accessories) ---
// Defensive: normalize SKU list first (so we can safely search by SKU)
let hardBundles = getPickAndMixSKUDetails(prod.AssociatedProductIDs, sPickAndMixSKUData);
if (!hardBundles) {
  hardBundles = [];  // ensure it's an array so indexing and findIndex won't crash
} else if (!Array.isArray(hardBundles)) {
  hardBundles = [hardBundles];
}

// Preselected detection must match BOTH SAMProductID and Item_Code from HardBundle
let isSelected = false;
let selectedRecord = [];
let sDefaultSKUIndex = 0;
let sSelectedSKU = '';
let sBtnAction = '';

if (sPreSelectedData !== false) {
  selectedRecord = sPreSelectedData.filter(function (hbItem) {
    const samMatch = String(hbItem.SAMProductID || '') === String(prod.SAM_Product_ID || '');
    const skuExists = hardBundles.some(function (sku) {
      return String(sku?.SKU || '') === String(hbItem.Item_Code || '');
    });
    return samMatch && skuExists;
  });

  isSelected = selectedRecord.length > 0;

  if (isSelected) {
    sSelectedSKU = String(selectedRecord[0].Item_Code || '');
    sDefaultSKUIndex = hardBundles.findIndex(function (sku) {
      return String(sku?.SKU || '') === sSelectedSKU;
    });
    if (sDefaultSKUIndex < 0) sDefaultSKUIndex = 0;

    // If you want the initial buttons to reflect preselection:
    sBtnAction = selectedRecord[0].Action || 'Select';
  }
}
//navya-08/01/2026-4492 end
							
                            var sBenifits = (prod.Benefits.length > 0 ? prod.Benefits.split('|') : []);
                            const firstTerm = prod.ValidPaymentTerm.split(",")[0];
							//Preety-07-01-2026-start
							var originalPricePlan = parseFloat(hardBundles[sDefaultSKUIndex]?.SSJ_Price || 0).toFixed(2);
							var discountPricePlan = Math.max(0,parseFloat(hardBundles[sDefaultSKUIndex]?.SSJ_Price || 0) - parseFloat(prod.Discount_RewardValue || 0)).toFixed(2)
							if(originalPricePlan == discountPricePlan){
								var planPrice = `
							<span class = "vha-ign-sec-disc-price">$${discountPricePlan} </span>
							
								`;
							}else{
								var planPrice = `
								<span class = "vha-ign-sec-orig-price a2">$${originalPricePlan} per month</span>
							<span class = "vha-ign-sec-disc-price">$${discountPricePlan} </span>
							
								`;
							}
							//Preety-07-01-26-end
                            $container.append(`<div class="tile"
												 data-msisdn="${sMSISDN}"
												 data-svc-key="${sSvcKey}"
												 data-category="${prod.Category || ''}"
												 data-samprod-id="${prod.SAM_Product_ID || ''}"
												 data-src-bundle="${(prod.BundleName ||'').trim()}"
												 data-product-id="${(hardBundles[sDefaultSKUIndex] && hardBundles[sDefaultSKUIndex].SKU) ? hardBundles[sDefaultSKUIndex].SKU : ''}"
												 data-sub-priority="${(pickMixMSISDN && pickMixMSISDN.SubscriptionPriority) ? pickMixMSISDN.SubscriptionPriority : ''}"
												 data-preselected="${isSelected}">
			<div class="tile-top">
				<div class ="tile-left">
					<div class= "brand"> ${prod.Brand || ''}</div>
					<div class="device ">${prod.Label } </div>
					<!-- Kovid Added to display stock status-->
				   <div class="vha-scj-stock" style="display:none">
									   <span class="stock-check-success"></span>
									   <span class="vha-scj-stock-status"></span>
								   </div> 
                </div>
				<div class="tile-divider"></div>
				<div class="tile-right">
					<div class = "vha-ign-bundle-col"> 
					 <span>From:</span>
						<div class="vha-ign-bund-dev-pri" data-totalpri = "${(hardBundles[sDefaultSKUIndex]?.TotalPrice + " ") || "$0.00"}" data-dicPrice="${parseFloat(prod.Discount_RewardValue || 0).toFixed(2)}" data-origPrice="${parseFloat(hardBundles[sDefaultSKUIndex]?.SSJ_Price || 0).toFixed(2)}">
						   
							${planPrice}
							<span>per month</span>
						</div>
						<div class = "vha-ign-totalcost-soft">
							<span class = "min-cost" style="display:block;">$${(hardBundles[sDefaultSKUIndex]?.TotalPrice + " ") || "$0.00"}</span>
							<span>min. cost over</span>
							<span class = "months">${(firstTerm + " " +"months") || "0"}</span>
						</div>
					</div>
			</div>
			</div>
		            ${renderDeviceOptions(prod, hardBundles, sSelectedSKU)}
         <hr class="vha-scj-line2" />
        ${sBenifits.length ?
        `<div class="sCustomBenifits toggleOpen"><span class="sBenifitTxt">Benifits</span><span class="sBenifitImg"><img src="images/custom/vha-ign-colapsed_24_24.svg" id="chevronimg"></span><ul class="benefits">
        ${(sBenifits).filter(b=> b && b.trim()).map(b => `<li>${b}</li>`).join('')}
        </ul></div>`:''}
		
		 <hr class="vha-scj-line2" />
		 <div class="delivery-date">Estimated delivery date:Tomorrow</div>
		<div class="tile-actions">
			<button class="select-btn ${(sBtnAction == 'Select' ? 'selected':'')}" ${(sBtnAction == 'Select' ? 'style="background-color:#F0F2F5"':'')}>${(sBtnAction == 'Select' ? 'Selected': 'Select')}</button>
			<button class="not-interested-btn ${(sBtnAction == 'Not Interested' ? 'selected':'')}" ${(sBtnAction == 'Not Interested' ? 'style="background-color:#F0F2F5"':'')}>Not Interested</button>
		</div>	
		</div>`);
                        }

                    });


                    $container.next('.pagination-row').remove();

                    var infoText = '';
                    if (dataSource.length > 0) {
                        infoText = (start + 1) + '-' + end + ' of ' + dataSource.length + ' items';

                    } else {
                        infoText = 'No Items';
                    }

                    var totalpages = Math.ceil(dataSource.length / itemsPerPage);
                    var DisPrev = page === 1 ? 'disabled' : '';
                    var DisNext = page === totalpages ? 'disabled' : '';
                    var prevPage = page > 1 ? page - 1 : 1;
                    var nextPage = page < totalpages ? page + 1 : totalpages;

                    var PaginationHtml = `<div class="pagination-row" data-section="${sectionClass}">
	  <span class="pagination-info">${infoText}</span>
	  <button class='arrow prev-arrow' data-page="${prevPage}" ${DisPrev}></button>
	  <button class='arrow next-arrow' data-page="${nextPage}" ${DisNext}></button>`;
                    $container.after(PaginationHtml);

                    $container.next('.pagination-row').find('.arrow').off('click').on('click', function() {
                        var newPage = parseInt($(this).attr('data-page'));
						let sMSISDNSelectedCart = false;
					let sGetPickAndMix = false;
					let sDevicesSelected =false;
					let sPlanSelected = false;
					let sPreSelectedNew = [];
					if(cartJSON && cartJSON.bundles[0]){
					 let sGetPickAndMixBundle = cartJSON.bundles[0].Bundle
					 if(sGetPickAndMixBundle !== undefined){
					sGetPickAndMix = sGetPickAndMixBundle.filter(sItem=> sItem.BundleCategory == 'PickAndMix')
					if(sGetPickAndMix.length >0){
					//Lakshmi 07-01-2026 Multiple new services start
					sMSISDNSelectedCart = sGetPickAndMix[0].services.filter(sItem => sItem.MSISDN == (SiebelApp.S_App.sMSISDN == "NewService" ? 'New Service' : SiebelApp.S_App.sMSISDN) && sItem.Id == SiebelApp.S_App.sServiceId)
					//Lakshmi 07-01-2026 Multiple new services end
					 if(sMSISDNSelectedCart.length> 0){
					  sDevicesSelected = sMSISDNSelectedCart[0].DeviceItem
					  if(sMSISDNSelectedCart[0].SDItem.length > 0){
					  sDevicesSelected = sDevicesSelected.concat(sMSISDNSelectedCart[0].SDItem) // wearables
					  }
					  if(sMSISDNSelectedCart[0].AccItem.length > 0){
					  sDevicesSelected = sDevicesSelected.concat(sMSISDNSelectedCart[0].AccItem) // Accessories
					  }
					  sPlanSelected = sMSISDNSelectedCart[0].PlanItem;
					 }
					}
					}
					}
					if(sCatType == "Device"){
						sPreSelectedNew = sDevicesSelected
					}else{
						sPreSelectedNew = sPlanSelected;
					}
                        renderTiles(SubTabId, newPage, sectionClass, dataSource, sCatType, sPickAndMixSKUData, sMSISDN, sPreSelectedNew);
                    });
					
					if(page == 1){
						$('.sRecommendation').remove();
						$('<div class="sRecommendation">#1 recommendation</div>').insertBefore('#'+SubTabId+' .vha-ign-Tilecontainer .tile:first-child>div:first-child');
					}
				//Kovid Nullify Postcode/Suburb on moving away from the tab
				 $(document).ready(function () {
						if ($("#Postcode").length) {
							$("#Postcode").val("");
						}
					});
					
				//Kovid Added for Stock Check
				   //setTimeout(() => {
					  const sProductIds = getVisibleProductCodes();
					  let postcode="";
					  console.log(sProductIds); // Optional: log or use the result
					  callStockCheckWorkflow(postcode,sProductIds);
					//},100);

                }
				
	//Kovid Added for Stock Check
	
		function getVisibleProductCodes() {
		  const productCodes = [];

		  document.querySelectorAll('.tiles-main .tile').forEach(tile => {
			if (tile.offsetParent !== null) { // checks if element is visible
			  const productId = tile.getAttribute('data-product-id');
			  if (productId) {
				productCodes.push(productId);
			  }
			}
		  });

		  return productCodes;
		}
``
	
	function callStockCheckWorkflow(postcode,productCodes) {
					new Promise(function (resolve, reject) {
						setTimeout(() => {
							try {
								const BS = SiebelApp.S_App.GetService("Workflow Process Manager");
								const Inputs = SiebelApp.S_App.NewPropertySet();
								Inputs.SetProperty("ProcessName", "VHA SSJ Stock Check Process");							
								Inputs.SetProperty("OrdFunction", "Acquisition");
								//let postcode = "";
								/*if(sTabTextCat === "Mobile Phones"){
									let fullValue = $('#vha-scj-shipp-postal-code-mobile').val();
									postcode = (fullValue || "").replace(/\D/g, '');
								}
								else if(sTabTextCat === "Tablets & MBB"){
									let fullValue = $('#vha-scj-shipp-postal-code-tablet').val();
									postcode = (fullValue || "").replace(/\D/g, '');
								}
								else if(sTabTextCat === "Accessories"){
									let fullValue = $('#vha-scj-shipp-postal-code-accessory').val();
									postcode = (fullValue || "").replace(/\D/g, '');
								}
								else{
									let fullValue = $('#vha-scj-shipp-postal-code-Wearble').val();
									postcode = (fullValue || "").replace(/\D/g, '');
								}
								let fullValue = $('#Postcode').val();
								postcode = (fullValue || "").replace(/\D/g, '');*/
								Inputs.SetProperty("PostCode", postcode);//postcode to be sent
								Inputs.SetProperty("QuoteId", "");
                                
								let srcType = "";
								let srcVal = "";
								let tabval = "";
								 // Determine SrcType and SrcVal based on tab
								switch (sTabTextCat) {
									case "Mobile Phones":
									case "Tablets & MBB":
									case "Fixed plans & devices":
									    tabval = 0;
										srcType = "VHA SSJ Product Info IO";
										srcVal = `[VHA SSJ Product Info.Type] = 'UniqueDevice' AND (${productCodes.map(code =>
											`[VHA SSJ Product Info.Product_Code] = '${code}'`).join(" OR ")})`;
										break;

									case "Wearables":
									    tabval = 1;
										srcType = "VHASSJWearableIO";
										srcVal = productCodes.map(code =>
											`[VHA Secondary Device Matrix UI BC.Product Code] = '${code}'`).join(" OR ");
										break;

									case "Accessories":
										tabval = 1;
										srcType = "VHASSJAccessoryMatrixIO";
										srcVal = productCodes.map(code =>
											`[VHA Accessory Matrix BC.Product Code] = '${code}'`).join(" OR ");
										break;

									default:
										break;
								}
								 Inputs.SetProperty("SrcType", srcType);
								 Inputs.SetProperty("SrcVal", srcVal);
								const Output = BS.InvokeMethod("RunProcess", Inputs);
								const resultSet = Output?.GetChildByType("ResultSet");
								/*if(resultSet.propArray.BWErrCode != 0){
									//alert("stock check failed");
									$(`.vha-scj-tabs-cont-main .current-plan-warning-box`).removeClass("displaynone");
									$(`.vha-scj-tabs-cont-main .current-plan-warning-box .warning-text`).text("Stock availability and/or Estimated Shipment Date (ESD) check failed. Please check stock and/or ESD manually and raise a Siebel Support ticket if you continue to receive this error.");
								}
								$(`.vha-scj-tabs-cont-main .current-plan-warning-box`).addClass("displaynone");*/
								const outSiebMsg = resultSet?.GetChildByType("OutSiebMsg");
								
									
								const finalOutput = outSiebMsg?.childArray?.[0]?.childArray?.[0]?.childArray?.[tabval]?.childArray;

								resolve(finalOutput);
							} catch (e) {
								reject(e);
							}
						}, 0);
					}).then(function (output) {
						let stockMap = {};
						output.forEach(obj =>{
							stockMap[obj.propArray.SKU] = obj.propArray.StockAvailability;
						});
						let deliverydateMap = {};
						output.forEach(obj =>{
							deliverydateMap[obj.propArray.SKU] = obj.propArray.EstDeliveryDt;
						});
						updateVisibleStockText(stockMap,deliverydateMap);
						console.log("Workflow executed successfully from Pic&Mix: "+sTabTextCat, output);
						console.log(stockMap,deliverydateMap);
						
					}).catch(function (error) {
						//console.error("Workflow execution failed:", error);
					});
				}
				
				
	function updateVisibleStockText(stockMap,deliverydateMap) {
					
				  $(`.vha-ign-Tilecontainer.tiles-main .tile:visible`).each(function () {
					const $card = $(this);
					const productId = $card.attr('data-product-id');
					const status = stockMap[productId];
                    const deliverydate = deliverydateMap[productId];
					const $stockContainer = $card.find('.vha-scj-stock');
					
					if (!status) 
					{
					$stockContainer.hide();
					return;
					}
					
					const $statusEl = $card.find('.vha-scj-stock-status');
					let statusText = '';
                     
					const $deliveryDateEl = $card.find('.delivery-date');
					const label = "Estimated delivery date:";

					// Replace only the date part
					if ($deliveryDateEl.length) {
						$deliveryDateEl.text(`${label} ${deliverydate}`);
					}

					switch (status) {
					  case 'Available':
						statusText = 'In Stock';
						break;
					  case 'Non-Orderable':
						statusText = 'Out of Stock';
						break;
					  case 'Back Order':
						statusText = 'Back-order';
						break;
					  case 'Low Stock':
						statusText = 'Low Stock';
						break;
					  default:
						statusText = '';
					}

					$statusEl.text(statusText);
					$stockContainer.show();
				  });
				}
	//Kovid End Stock Check

                function getPickAndMixSKUDetails(sAssProd, sPickAndMixSKUData) {
                    var filterRecords = []
                    if (sAssProd !== undefined && sPickAndMixSKUData !== undefined) {
                        const sAssProdArr = sAssProd.split(',').map(x => x.trim());
                        filterRecords = sPickAndMixSKUData.filter(item => sAssProdArr.includes(item.SKU))

                    }
                    return filterRecords;
                }

                function renderDeviceOptions(sProdDevice, sPickAndMixSKU, sSelectedSKU) {
                    var sHtml = '';
					let sRewardTerm = ''; 
					if(sProdDevice.ValidPaymentTerm !== ''){
						sRewardTerm = sProdDevice.ValidPaymentTerm;
						sRewardTerm = sRewardTerm.split(',');
						if(!isNaN(sRewardTerm[0])){
							if(Number(sRewardTerm[0]) < 2){
								sRewardTerm = sRewardTerm[0]+' month';
							}else{
								sRewardTerm = sRewardTerm[0]+' months';
							}
						}
					}
                    if (sProdDevice.Category == "Handset" || sProdDevice.Category == "Tablet" || sProdDevice.Category == "MBB") {
                        sHtml += `<div class="tile-options">
				<div class="terms"><div class="Discount-term">Discount term </div><div class="Discount-term-data">${sRewardTerm}</div></div>
			   <div class="dropdownrow">
					<div class="label">Storage</div>
					<div class="value">
						
							${renderDrpdwnDetailsPickMix(sProdDevice, "deviceStorage", sPickAndMixSKU, sSelectedSKU)}
						
					</div>
				</div>
				<div class="dropdownrow">
					<div class="label">Colour</div>
					<div class="value">
						
							${renderDrpdwnDetailsPickMix(sProdDevice, "deviceColour", sPickAndMixSKU, sSelectedSKU)}
						
					</div>
				</div>
				${sProdDevice.ValidPaymentTerm !='' && (sPaymentTerm = sProdDevice.ValidPaymentTerm.split(',')) ?
				`<div class="dropdownrow">
					<div class="label">Payment Term:</div>
					<div class="value">
					<select class="payment">
					${(sPaymentTerm || []).map(opt => `<option>${opt} months</option>`).join('')}
					</select>
					</div>
				</div>`:''}
			</div>`
                    } else if (sProdDevice.Category == "Wearable" || sProdDevice.Category == "Accessory") {
                        sHtml += `<div class="tile-options">
				<div class="terms"><div class="Discount-term">Discount term </div><div class="Discount-term-data">${sRewardTerm}</div></div>
				${sPickAndMixSKU.length >0 && sPickAndMixSKU[0].Band !== undefined ? 
					`<div class="dropdownrow">
					<div class="label">Colour</div>
					<div class="value">
						
							${renderDrpdwnDetailsPickMix(sProdDevice, "wearColour", sPickAndMixSKU, sSelectedSKU)}
						
					</div>
				</div>
				<div class="dropdownrow">
					<div class="label">Case size</div>
					<div class="value">
						
							${renderDrpdwnDetailsPickMix(sProdDevice, "wearCaseSize", sPickAndMixSKU, sSelectedSKU)}
						
					</div>
				</div>
				<div class="dropdownrow">
					<div class="label">Band</div>
					<div class="value">
						
							${renderDrpdwnDetailsPickMix(sProdDevice, "wearBand", sPickAndMixSKU, sSelectedSKU)}
						
					</div>
				</div>
				<div class="dropdownrow">
					<div class="label">Band size</div>
					<div class="value">
						
							${renderDrpdwnDetailsPickMix(sProdDevice, "wearBandSize", sPickAndMixSKU, sSelectedSKU)}
						
					</div>
					</div>`:''}
				${sProdDevice.ValidPaymentTerm !='' && (sPaymentTerm = sProdDevice.ValidPaymentTerm.split(',')) ?
				`<div class="dropdownrow">
					<div class="label">Payment Term:</div>
					<div class="value">
					<select class="devicedrpdwn payment">
					${(sPaymentTerm || []).map(opt => `<option>${opt} months</option>`).join('')}
					</select>
					</div>
				</div>`:''}
				</div><hr>`

                    } else if (sProdDevice.Category == "Modem") {
                        const terms = (sProdDevice.ValidPaymentTerm || "")
                            .split(",")
                            .map(term => term.trim())
                            .filter(term => term) // remove empty strings
                            .map(Number); // convert to numbers

                        const maxTerm = Math.max(...terms);

                        sHtml += `<div class="tile-options">
					<div class="terms">
					${(sRewardTerm !='') ?
						`<div class="Discount-term">Discount term </div>
						<div class="Discount-term-data">${sRewardTerm}</div>
					</div>`:''}
					${sProdDevice.ValidPaymentTerm !='' && (sPaymentTerm = sProdDevice.ValidPaymentTerm.split(',')) ?
				`<div class="dropdownrow">
					<div class="label">Payment Term:</div>
					<div class="value">
					<select class="devicedrpdwn payment">
					${(sPaymentTerm || []).map(opt => `<option>${opt} months</option>`).join('')}
					</select>
					</div>
				</div>`:''}
				</div>`;
                    }

                    return sHtml
                }

                function renderPlanDetails(sPlan) {

                    var sRetHtml = '';
                    if (sPlan.Category == "Voice" && sPlan.SubCategory == "Plan") {

                        sRetHtml += '<div class="row"><div class="label">Plan Contract Term</div><div class="value">' + (sPlan.SSJ_Contract_Type ? sPlan.SSJ_Contract_Type : "") + '</div></div>';
                        sRetHtml += '<div class="row"><div class="label">Discount term</div><div class="value">'+(sPlan.Discount_RewardTerm)+' months</div></div>';
                        sRetHtml += '<div class="row"><div class="label">National Calls</div><div class="value">'+(sPlan.SSJ_National_Call ? sPlan.SSJ_National_Call : "Unlimited")+'</div></div>';
                        sRetHtml += '<div class="row"><div class="label">National SMS</div><div class="value">'+(sPlan.SSJ_National_SMS ? sPlan.SSJ_National_SMS : "Unlimited")+'</div></div>';
                        sRetHtml += '<div class="row"><div class="label">IDD Zone 1</div><div class="value">' + (sPlan.SSJ_IDD_Zone_1 ? sPlan.SSJ_IDD_Zone_1 : "Not Included") + '</div></div>';
                        sRetHtml += '<div class="row"><div class="label">IDD Zone 2</div><div class="value">' + (sPlan.SSJ_IDD_Zone_2 ? sPlan.SSJ_IDD_Zone_2 : "Not Included") + '</div></div>';
                    }
                    // Dhana Fixed Plans
                    if ((sPlan.Category == "NBN" || sPlan.Category == "Fixed Wireless" || sPlan.Category == "Vision" || sPlan.Category == "Opticomm") && sPlan.SubCategory == "Plan") {
                       sRetHtml += '<div class="row"><div class="label plan-info-label">Plan contract term</div><div class="value plan-info-value">'+(sPlan.SSJ_Contract_Type ? sPlan.SSJ_Contract_Type : "")+'</div></div>'; 
                        sRetHtml += '<div class="row"><div class="label plan-info-label">Discount term</div><div class="value plan-info-value">' + (sPlan.Discount_RewardTerm) + '<span> months</span></div></div>'; //add RewardTerm
                        sRetHtml += '<div class="row noIcon"><div class="value plan-info-value">Typical evening speeds (7pm-11pm)</div></div>';
                        sRetHtml += '<div class="row"><div class="label plan-info-label">Max speed</div><div class="value plan-info-value">' + (sPlan.SSJ_Download_Speed ? sPlan.SSJ_Download_Speed : "0Mbps") + '</div></div>';
                        sRetHtml += '<div class="row"><div class="label plan-info-label">Download</div><div class="value plan-info-value">' + (sPlan.SSJ_Download_Speed ? sPlan.SSJ_Download_Speed : "0Mbps") + '</div></div>';
                        sRetHtml += '<div class="row"><div class="label plan-info-label">Upload</div><div class="value plan-info-value">' + (sPlan.SSJ_Upload_Speed ? sPlan.SSJ_Upload_Speed : "0Mbps") + '</div></div>';
                    }
					if (sPlan.Category == "Mobile Add Ons" || sPlan.Category == "Device Add Ons" || sPlan.Category == "Home Internet Add Ons") {
						
						sRetHtml += '<div class="row"><div class="label plan-info-label">Plan contract term</div><div class="value plan-info-value">'+(sPlan.SSJ_Contract_Type ? sPlan.SSJ_Contract_Type : "")+'</div></div>'; 
                        sRetHtml += '<div class="row"><div class="label plan-info-label">Discount term</div><div class="value plan-info-value">' + (sPlan.Discount_RewardTerm) + '<span> months</span></div></div>'; //add RewardTerm
						 sRetHtml += '<div class="rows"><div class="value plan-info-value">Device care</div></div>';
						 sRetHtml += '<div class="row"><div class="label plan-info-label">Add on 1</div><div class="value plan-info-value">' + (sPlan.Discount_RewardTerm) + '<span> month</span></div></div>'; //add RewardTerm
						 sRetHtml += '<div class="row"><div class="label plan-info-label">Add on 2</div><div class="value plan-info-value">' + (sPlan.Discount_RewardTerm) + '<span> month</span></div></div>'; //add RewardTerm
					}
					if (sPlan.Category == "MBB") {
						
						sRetHtml += '<div class="row"><div class="label plan-info-label">Plan contract term</div><div class="value plan-info-value">'+(sPlan.SSJ_Contract_Type ? sPlan.SSJ_Contract_Type : "")+'</div></div>'; 
                        sRetHtml += '<div class="row"><div class="label plan-info-label">Discount term</div><div class="value plan-info-value">' + (sPlan.Discount_RewardTerm) + '<span> months</span></div></div>'; //add RewardTerm
						
					}
                    return sRetHtml;
                }

                function renderDrpdwnDetailsPickMix(b, dropdwncase, sPickAndMixSKU, sSelectedSKU) {
                    // Map dropdwncase to actual key in JSON
                    let key = "";
                    switch (dropdwncase) {
                        case "deviceStorage":
                            key = "Storage";
                            break;
                        case "deviceColour":
                            key = "Color";
                            break;
                        case "wearColour":
                            key = "Color";
                            break;
                        case "wearCaseSize":
                            key = "CaseSize";
                            break;
                        case "wearBand":
                            key = "Band";
                            break;
                        case "wearBandSize":
                            key = "BandSize";
                            break;
                        default:
                            return "";
                    }

                    // Collect unique value → sku pairs
                    let softBundleList = sPickAndMixSKU
                    const uniqueMap = new Map();
                    // If it's a single object, wrap it in an array
                    if (!Array.isArray(softBundleList)) {
                        softBundleList = [softBundleList];
                    }

                    softBundleList?.forEach(item => {
                        let val = item[key];
                        if (val && !uniqueMap.has(val)) {
                            uniqueMap.set(val, item.SKU);
                        }
                    });


                    /*const uniqueMap = new Map();
		  b.HardBundleSKUs?.forEach(item => {
			let val = item[key];
			if (val && !uniqueMap.has(val)) {
			  uniqueMap.set(val, item.SKU);
			}
		  });*/
		 
			  
			  // Convert to <option> strings
                    const optionsHTML = [...uniqueMap.entries()]
                        .map(([val, sku]) => `<option ${(sSelectedSKU == sku ? "selected" : "")} data-sku="${sku}" value="${val}">${val}</option>`)
                        .join("");
						return `<select class="devicedrpdwn${(uniqueMap.size == 1)? " readonly": ""}" id = "${dropdwncase}">${optionsHTML}</select>`
                }
	function isValuePresent(b, dropdwncase, sPickAndMixSKU){
			 let key = "";
			 let isPresent = false;
                    switch (dropdwncase) {
                        case "deviceStorage":
                            key = "Storage";
                            break;
                        case "deviceColour":
                            key = "Color";
                            break;
                        case "wearColour":
                            key = "Color";
                            break;
                        case "wearCaseSize":
                            key = "CaseSize";
                            break;
                        case "wearBand":
                            key = "Band";
                            break;
                        case "wearBandSize":
                            key = "BandSize";
                            break;
                        default:
                            return "";
                    }
					let softBundleList = sPickAndMixSKU
                    const uniqueMap = new Map();
                    // If it's a single object, wrap it in an array
                    if (!Array.isArray(softBundleList)) {
                        softBundleList = [softBundleList];
                    }
					softBundleList?.forEach(item => {
                        let val = item[key];
                        if (val && !uniqueMap.has(val)) {
                            uniqueMap.set(val, item.SKU);
                        }
                    });
					if(uniqueMap.size > 0){
					isPresent = true;	
					}
					return isPresent
}

                function renderSection(SubTabId, order) {
					var sTitle = "Before searching, select a reason that reflects the customer's situation. This helps match them with the most relevant plansplans or offers based on their needs or current eligibility."
                    var $content = $('#' + SubTabId);
                    $content.empty();

                    if (order == 'device-first') {
                        $content.append(`<h2>Devices</h2>
						   <div class="vha-ign-AddOtherDeviceSection">
							
						 <button class="vha-section-other-device">Find other device offers</button>
						 <span class="hoverTitle"><span>Find other device offers</span><span>${sTitle}</span></span>
						 </div>
						<div class="vha-ign-Tilecontainer tiles-main"></div>
						<div class="vha-ign-tab-pagination pagination-main"></div>
						 <button class="vha-select-later-btn">Select a device later</button> 
						<hr>
						<h2>Plan</h2>
						<div class="vha-ign-AddOtherDeviceSection">
							
						 <button class="vha-section-other-plan">Find other plan offers</button> 
						 <span class="hoverTitle"><span>Find other plan offers</span><span>${sTitle}</span></span>
						 </div>
						<div class="vha-ign-Tilecontainer tiles-second"></div>
						<div class="vha-ign-tab-pagination pagination-second"></div>`);
                    } else if (order = 'Plan-first') {
                        $content.append(`
						<h2>Plan</h2>
						<div class="vha-ign-AddOtherDeviceSection">
							
						 <button class="vha-section-other-plan">Find other plan offers</button> 
						 <span class="hoverTitle"><span>Find other plan offers</span><span>${sTitle}</span></span>
						 </div>
						<div class="vha-ign-Tilecontainer tiles-second"></div>
						<div class="vha-ign-tab-pagination pagination-second"></div>
						<h2>Devices</h2>
						<div class="vha-ign-AddOtherDeviceSection">
						
						 <button class="vha-section-other-device">Find other device offers</button>
						 <span class="hoverTitle"><span>Find other device offers</span><span>${sTitle}</span></span>
						 </div>
						<div class="vha-ign-Tilecontainer tiles-main"></div>
						<div class="vha-ign-tab-pagination pagination-main"></div>
						<button class="vha-select-later-btn">Select a device later</button> 
						<hr>
					   `);
                    }

                }

                function showsubtabContent(SubTabId, page, sTabTextCatInp, sClickedSection, sSearchTerm) {
					
					
					// If we’re not in a New Service flow, make sure serviceId is cleared
					clearServiceContextIfNotNew();
                    var sMSISDN = SiebelApp.S_App.sMSISDN;
                    if (SiebelApp.S_App.sMSISDN == '' || SiebelApp.S_App.sMSISDN === undefined) { // added dummy 1st MSISDN till edit functionality is buillt
                        sMSISDN = hardBundlesJson.PickAndMix[0]['MSISDN']
                    } else if (SiebelApp.S_App.sMSISDN == 'NewService') { //Add new service
                        sMSISDN = 'Dummy';
						
                    }
					// pre selected section start
					var sMSISDNSelectedCart = false;
					var sGetPickAndMix = false;
					var sDevicesSelected =false;
					var sPlanSelected = false;
					if(cartJSON && cartJSON.bundles[0]){
					 var sGetPickAndMixBundle = cartJSON.bundles[0].Bundle
					 if(sGetPickAndMixBundle !== undefined){
					sGetPickAndMix = sGetPickAndMixBundle.filter(sItem=> sItem.BundleCategory == 'PickAndMix')
					if(sGetPickAndMix.length >0){
						sGetPickAndMixBundle
						//Lakshmi_07-01-2026_multiple new services start
					  sMSISDNSelectedCart = sGetPickAndMix[0].services.filter(sItem => sItem.MSISDN == (SiebelApp.S_App.sMSISDN == "NewService" ? 'New Service' : SiebelApp.S_App.sMSISDN) && sItem.Id == SiebelApp.S_App.sServiceId)
					  //Lakshmi_07-01-2026_multiple new services end
					 if(sMSISDNSelectedCart.length> 0){
					  sDevicesSelected = sMSISDNSelectedCart[0].DeviceItem
					  if(sMSISDNSelectedCart[0].SDItem.length > 0){
					  sDevicesSelected = sDevicesSelected.concat(sMSISDNSelectedCart[0].SDItem) // wearables
					  }
					  if(sMSISDNSelectedCart[0].AccItem.length > 0){
					  sDevicesSelected = sDevicesSelected.concat(sMSISDNSelectedCart[0].AccItem) // Accessories
					  }
					  
					  sPlanSelected = sMSISDNSelectedCart[0].PlanItem;
					 
					 }
					}
					}
					}
					// pre selected section end
                    if (sClickedSection != '' && sClickedSection !== undefined) {
                        var sPlan = tabRules[sTabTextCatInp].filter(sItem => sItem.childSection == "plan");
                        var sDevices;
                        sDevices = tabRules[sTabTextCatInp].filter(sItem => sItem.childSection == "devices");
                        if (sTabTextCatInp === "Fixed plans & devices") {
                            // sMSISDN = hardBundlesJson.PickAndMix[2]['MSISDN'];//comment line after cart edit built
                            sDevices = tabRules[sTabTextCatInp].filter(sItem => sItem.SubCategory == "Equipment");
                        }
                        var sItems = tabRules[sTabTextCatInp].filter(sItem => sItem.childSection == "items");
                        var sPickAndMixMeta = hardBundlesJson.PickAndMix.filter(sItem => sItem.MSISDN == sMSISDN)
                        if (sPickAndMixMeta !== undefined && sPickAndMixMeta.length > 0) {
                            var sPickAndMixData = sPickAndMixMeta[0].PickAndMixDetails;
                            var sPickAndMixSKUData = sPickAndMixMeta[0].PickAndMixSKUs;
                            var sDeviceData = filterProductsBysData(sPickAndMixData, sDevices)
							//sDeviceData = sDeviceData.filter(sItem => sItem.Label.indexOf(sSearchTerm) > -1);
                            if (typeof page === 'undefined') page = 1;
                            if (sClickedSection == 'Plan') {
                                var sPlanData = filterProductsBysData(sPickAndMixData, sPlan);
								//sPlanData = sPlanData.filter(sItem => sItem.Label.indexOf(sSearchTerm) > -1);
                                renderTiles(SubTabId, page, 'tiles-second', sPlanData, 'Plan', sPickAndMixSKUData, sMSISDN, sPlanSelected);
                            } else if (sClickedSection == 'Devices') {
                                renderTiles(SubTabId, page, 'tiles-main', sDeviceData, 'Device', sPickAndMixSKUData, sMSISDN, sDevicesSelected);
                            }
                        }
                    } else {
                        var sPlan = tabRules[sTabTextCatInp].filter(sItem => sItem.childSection == "plan");
                        var sDevices;
                        sDevices = tabRules[sTabTextCatInp].filter(sItem => sItem.childSection == "devices");
                        if (sTabTextCatInp === "Fixed plans & devices") {
                            // sMSISDN = hardBundlesJson.PickAndMix[2]['MSISDN'];//comment line after cart edit built
                            sDevices = tabRules[sTabTextCatInp].filter(sItem => sItem.SubCategory == "Equipment");
                        }
                        var sItems = tabRules[sTabTextCatInp].filter(sItem => sItem.childSection == "items");
                        var sPickAndMixMeta = hardBundlesJson.PickAndMix.filter(sItem => sItem.MSISDN == sMSISDN)
                        if (sPickAndMixMeta !== undefined && sPickAndMixMeta.length > 0) {
                            var sPickAndMixData = sPickAndMixMeta[0].PickAndMixDetails;
                            var sPickAndMixSKUData = sPickAndMixMeta[0].PickAndMixSKUs;
                            var sDeviceData = filterProductsBysData(sPickAndMixData, sDevices)
							sDeviceData = sDeviceData.filter(sItem => (((sItem.BundleName != null || sItem.BundleName != "") && sItem.BundleParentTopOffers == "true") || ((sItem.BundleName == null || sItem.BundleName == "") && sItem.TopOffers == "true")));
                            if (typeof page === 'undefined') page = 1;
                            if (sPlan.length > 0) {
                                var sPlanData = filterProductsBysData(sPickAndMixData, sPlan);
								sPlanData = sPlanData.filter(sItem => ((sItem.BundleName != null && sItem.BundleParentTopOffers == "true") || ((sItem.BundleName == null || sItem.BundleName == "") && sItem.TopOffers == "true")));
                                renderSection(SubTabId, 'device-first');
                                //renderSection(SubTabId,'Plan-first');
                                renderTiles(SubTabId, page, 'tiles-main', sDeviceData, 'Device', sPickAndMixSKUData, sMSISDN, sDevicesSelected);
                                renderTiles(SubTabId, page, 'tiles-second', sPlanData, 'Plan', sPickAndMixSKUData, sMSISDN, sPlanSelected);

                            } else {
								
                                if (sItems.length > 0) {
									var sItemdata = filterProductsBysData(sPickAndMixData, sItems);
                                    renderTiles(SubTabId, page, 'tiles-main', sItemdata, 'Plan', sPickAndMixSKUData, sMSISDN, sPlanSelected);
                                } else {
                                    renderTiles(SubTabId, page, 'tiles-main', sDeviceData, 'Device', sPickAndMixSKUData, sMSISDN, sDevicesSelected);
                                }
                            }
                        }
                    }
                    //renderPagination(SubTabId,page);
					let counter = 0 // Expand collapse icon at device level
					$('.vha-ign-tab.active').find('h2').each(function(e){
						counter++;
						let CollapseClass = '';
						if(counter > 1){
							CollapseClass = 'sCollapse';	
						}
						if($('.vha-ign-tab.active').find('h2').length > 1 && !$(this).parent().hasClass('sOtherCollapse')){
							$(this).wrap('<div class="sOtherCollapse '+CollapseClass+'" ></div>');
							$(this).parents('.sOtherCollapse').append('<span class="sCollapseIcon"></span>');
								$(this).parents('.sOtherCollapse').find('.sCollapseIcon').click(function(e){
									$(this).parents('.sOtherCollapse').toggleClass('sCollapse');
								});
						}
					});
					$('.vha-ign-Tilecontainer .tile .dropdownrow .payment').change(function(e){
						let noOfMonths = 0;
							if(e.currentTarget.value !== undefined && e.currentTarget.value !== ''){
						noOfMonths = e.currentTarget.value.replaceAll(/months| /g, '');
								noOfMonths = Number(noOfMonths)
								var sTotalPrice =  $(e.currentTarget).parents('.tile').find('.vha-ign-bund-dev-pri').attr('data-totalpri');
								let sOrigPri = (sTotalPrice/noOfMonths).toFixed(2);
								let sDiscPri = $(e.currentTarget).parents('.tile').find('.vha-ign-bund-dev-pri').attr('data-dicprice');
								sDiscPri = Number(sDiscPri);
								let sFinalPri = sOrigPri-sDiscPri;
								sFinalPri = sFinalPri.toFixed(2);
								if(sFinalPri !== undefined && sFinalPri !== '' && !isNaN(sFinalPri)){
								$(e.currentTarget).parents('.tile').find('.vha-ign-sec-orig-price').text('$'+sOrigPri+' per month')
								$(e.currentTarget).parents('.tile').find('.vha-ign-sec-disc-price').text('$'+sFinalPri);
								$(e.currentTarget).parents('.tile').find('.vha-ign-totalcost-soft .months').text(e.currentTarget.value);
								}
								console.log(sFinalPri)
								
							}
						});
                }

                function sDataToPairs(sData) {
                    const pairs = [];
                    if (!sData) return pairs;

                    if (Array.isArray(sData)) {
                        for (const it of sData) {
                            const cats = toArr(it.category ?? it.categories);
                            const subs = toArr(it.SubCategory ?? it.SubCategories);
                            for (const c of cats)
                                for (const s of subs) {
                                    if (String(c).trim() && String(s).trim())
                                        pairs.push({
                                            category: String(c).trim(),
                                            SubCategory: String(s).trim()
                                        });
                                }

                        }
                    } else if (typeof sData === 'object') {
                        const cats = toArr(sData.category ?? sData.categories);
                        const subs = toArr(sData.SubCategory ?? sData.SubCategories);
                        for (const c of cats)
                            for (const s of subs) {
                                if (String(c).trim() && String(s).trim())
                                    pairs.push({
                                        category: String(c).trim(),
                                        SubCategory: String(s).trim()
                                    });
                            }
                    }
                    // de - dupe
                    const seen = new Set()
                    return pairs.filter(p => {
                        const key = k(p.category, p.SubCategory);
                        if (seen.has(key)) return false;
                        seen.add(key);
                        return true;
                    });

                }

                function filterProductsBysData(pickAndMix, sFilter) {
					pickAndMix = toArr(pickAndMix);
                    const pairs = sDataToPairs(sFilter);
                    const wanted = new Set(pairs.map(p => k(p.category, p.SubCategory)));
                    return (pickAndMix || []).filter(prod => wanted.has(k(prod.Category ?? "", prod.SubCategory ?? "")));
                }

                function toArr(v) {
                    return v == null ? [] : (Array.isArray(v) ? v : [v]);
                }
                const k = (c, s) => `${String(c).trim().toLowerCase()}||${String(s).trim().toLowerCase()}`
                VHA_Customized_recommendations_AppletPR.prototype.EndLife = function() {
                    // EndLife is where we perform any required cleanup.
                    // Add code here that should happen before default processing
                    SiebelAppFacade.VHA_Customized_recommendations_AppletPR.superclass.EndLife.apply(this, arguments);
                    // Add code here that should happen after default processing
                }
				
				//Kovid: Added to handle Dropdowns
				function handlePMDropdownChange(dropdownElement, event) {
					//const dropdownElement= event.target;
					const selectedOption = dropdownElement.options[dropdownElement.selectedIndex];
					const selectedSKU = selectedOption?.getAttribute('data-sku');
					if (!selectedSKU) return;
				 
					// STEP 1: Find the tile (whole card)
					const tileElement = dropdownElement.closest('.tile');
					if (!tileElement) return;
				 
					// STEP 2: Find the current section (Tablet / Wearable / Device)
					const category = tileElement.getAttribute("data-category");
					const sectionElement = dropdownElement.closest('.tile-options');//dropdownElement.closest('.vha-ign-rank-group');
					if (!sectionElement) return;
				 
					// STEP 3: Collect identifiers
					const tMSISDN = tileElement.getAttribute('data-msisdn');  
					//const dataRank = sectionElement.querySelector('.vha-ign-equip-label')?.getAttribute('data-rank');
					//const bundleParentRank = dataId.match(/\d+$/)[0];  // Extract last digit
					if (category === "Voice" || category === "NBN") {
                        prodselected = tileElement.querySelector(".plan-name").textContent.trim();
                    } else {
                        prodselected = tileElement.querySelector(".device").textContent.trim();
                    }
				 
					// STEP 4: Match SKU from data (only inside this section)
					const matched1 = hardBundlesJson.PickAndMix.find(mp =>mp.MSISDN === tMSISDN);
					 
					if (!matched1) {
					  //console.warn("No HardBundle matched for rank:", bundleParentRank, "and dataRank:", dataRank);
					  return; // exit early, nothing to do
					}
					
					let matched = null;
			 
					if (Array.isArray(matched1.PickAndMixSKUs)) {
					  matched = matched1.PickAndMixSKUs.find(m1 => m1.SKU === selectedSKU);
					} else if (matched1.PickAndMixSKUs) {
					  // If it's a single object, wrap into array
					  matched = (matched1.PickAndMixSKUs.SKU === selectedSKU) ? matched1.PickAndMixSKUs : null;
					}
				 
					if (matched) {
						//  Apply only inside this section (Tablet OR Device OR Wearable)
						//const category = matched1.Category;
						
						if(category === "Handset" || category === "Tablet")
						{
							if (matched.Color) {
								const colorDropdown = sectionElement.querySelector('#deviceColour');
								if (colorDropdown)
								{
									colorDropdown.value = matched.Color;
									colorDropdown.classList.add("selected");
								}
							}
							if (matched.Storage) {
								const storageDropdown = sectionElement.querySelector('#deviceStorage');
								if (storageDropdown) 
								{	
									storageDropdown.value = matched.Storage;
									storageDropdown.classList.add("selected");
								}
							}
						}
						if(category === "Wearable")
						{
							if (matched.Color) {
								const sColorDropdown = sectionElement.querySelector('#wearColour');
								if (sColorDropdown) 
								{
									sColorDropdown.value = matched.Color;
									sColorDropdown.classList.add("selected");
								}
							}
							if (matched.Band) {
								const bandDropdown = sectionElement.querySelector('#wearBand');
								if (bandDropdown) 
								{
									bandDropdown.value = matched.Band;
									bandDropdown.classList.add("selected");
								}
							}
							if (matched.BandSize) {
								const bandSizeDropdown = sectionElement.querySelector('#wearBandSize');
								if (bandSizeDropdown) 
								{
									bandSizeDropdown.value = matched.BandSize;
									bandSizeDropdown.classList.add("selected");
								}
							}
							if (matched.CaseSize) {
								const caseSizeDropdown = sectionElement.querySelector('#wearCaseSize');
								if (caseSizeDropdown) 
								{
									caseSizeDropdown.value = matched.CaseSize;
									caseSizeDropdown.classList.add("selected");
								}
							}
						}
						// ... add others like CaseSize if required
							tileElement.querySelector('.vha-ign-sec-orig-price').textContent = `$${matched['SSJ_Price']} per month`;
					 
							const rewardValue = matched1.Discount_RewardValue || 0;
							const discountedPrice = parseFloat(matched['SSJ_Price']) - parseFloat(rewardValue || 0);
							if(discountedPrice < 0)
								discountedPrice = 0.00;
							
							tileElement.querySelector('.vha-ign-sec-disc-price').textContent = `$${discountedPrice.toFixed(2)}`;
							
							//const tile = sectionElement.querySelector(".tile");
							if (tileElement) {
							  tileElement.setAttribute("data-product-id", matched.SKU);
							}
							
							tileElement.querySelector('.vha-ign-totalcost-soft .min-cost').textContent = `$${matched['TotalPrice']}`;
							updatePickNMixTotalPrice(tileElement);
							/*tileElement.querySelector('.other-main-orig-pri').textContent = `$${matched1['BundlePrice']}`;
							tileElement.querySelector('.other-main-disc-pri').textContent = `$${matched1['DiscountedBundlePrice']}`;*/
						} else {
							console.log('No matching SKU with bundle rank and MSISDN found.');
						}
				}
				
				function updatePickNMixTotalPrice(tile)
				{
					 if (!tile) return;
					 
					 // Collect all secondary prices inside this tile
					const origEls = tile.querySelectorAll(".vha-ign-sec-orig-price");
					const discEls = tile.querySelectorAll(".vha-ign-sec-disc-price");
					
					let origTotal = 0;
					let discTotal = 0;
				 
					origEls.forEach(el => {
					  origTotal += parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0;
					});
				 
					discEls.forEach(el => {
					  discTotal += parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0;
					});
					
					   // Update header section in the tile
						const origPri = tile.querySelector(".other-main-orig-pri");
						const discPri = tile.querySelector(".other-main-disc-pri");
					 
						if (origPri) origPri.textContent = `$${origTotal.toFixed(2)}`;
						if (discPri) discPri.textContent = `$${discTotal.toFixed(2)}`;
					 
						/*console.log("Tile updated:", {
						  tileId: tile.getAttribute("data-id"),
						  origTotal,
						  discTotal
						});*/
				}
							//Kovid: Added to capture Dropdowns
				
				function capturePMDropdownChange(dropdownElement, selectedValue) {
	  // find parent tile
				  let tile = dropdownElement.closest(".tile");
				  if (!tile) return;
				 
				  // nearest MSISDN
				 // let msisdnElem = dropdownElement.closest(".vha-ign-msisdn-group")
					//				?.querySelector(".vha-ign-msisdn");
				  let msisdn = tile.getAttribute('data-msisdn');
				 
				  // nearest productId
				  const selectedOption = Array.from(dropdownElement.options).find(opt => opt.value === selectedValue);
				  //let productElem = dropdownElement.closest("[data-product-id]");
				  let productId = selectedOption ? selectedOption.getAttribute("data-sku") : null;
				 
				  // category (like Device, Wearable, etc.)
				  //let rankGroup = dropdownElement.closest(".vha-ign-rank-group");
				  //let category = rankGroup?.querySelector(".vha-ign-bundle-row[data-cat]")?.getAttribute("data-cat");
				  let category = tile.getAttribute("data-category");
				 
				  if (!msisdn || !productId) {
					console.warn("Could not find msisdn or productId for dropdown:", dropdownElement);
					return;
				  }
				 
				  // collect all dropdowns in same group
				  //let bundleDetails = dropdownElement.closest(".vha-ign-bundle-details"); // adjust class if needed
				  let allDropdowns = tile ? tile.querySelectorAll("select") : [dropdownElement];
				 
				  let options = {};
				  allDropdowns.forEach(dd => {
					let name = dd.name || dd.getAttribute("id") || "option";
					let value = dd.value;
					options[name] = value;
				  });
				 
				 
				  let origPriceElem = tile?.querySelector(".vha-ign-sec-orig-price").textContent.trim();
				  let discountPriceElem = tile?.querySelector(".vha-ign-sec-disc-price").textContent.trim();
				  let totalPriceElem = tile?.querySelector(".min-cost").textContent.trim();
				  let termtxt = tile?.querySelector(".months").textContent.trim();
				  let term = termtxt.match(/\d+/)[0];
				  /*function parsePrice(val) {
					if (!val) return null;
					return parseFloat(val.replace(/[^0-9.-]/g, ""));
				  }*/
				 
				  // check if entry already exists
				  let existing = pendingUpdates.find(u =>
					u.msisdn === msisdn &&
					u.productId === productId &&
					u.category === category
				  );
				 
				  if (existing) {
					existing.options = options;
					existing.pricing = pricing;
				  } else {
					 const tileId = "";
					pendingUpdates.push({
					  BundleId: tileId,
					  MSISDN: msisdn,
					  Category: category,
					  Item_Code: productId,
					  OrigPrice: origPriceElem,
					  DiscountPrice: discountPriceElem,
					  TotalPrice: totalPriceElem,
					  DeviceTerm: term,
					  UI_Capacity: options.deviceStorage,
					  UI_Color: options.deviceColour,
					  Color: options.wearColour,
					  UI_Band: options.wearBand,
					  UI_BandSize: options.wearBandSize,
					  UI_CaseSize: options.wearCaseSize
					});
				  }
				}
				
                                //Marvin: Added for JSON
				function buildCartJSON(tile, Bundles, sTileSelect) {
				  // ---- 1) Guard & init (never wipe cart JSON) ----
				  if (!cartJSON || !Array.isArray(cartJSON.bundles)) {
					cartJSON = { bundles: [{ InteractionId: "", Bundle: [] }] };
				  }
				  if (!cartJSON.bundles[0]) {
					cartJSON.bundles[0] = { InteractionId: "", Bundle: [] };
				  }
				  if (!Array.isArray(cartJSON.bundles[0].Bundle)) {
					cartJSON.bundles[0].Bundle = [];
				  }

				  // ---- 2) Current tile context ----
				  var tileSrcBundle = (tile.getAttribute("data-src-bundle") || "").trim();
				  var svcCategory     = tile.getAttribute("data-category") || "";
				  var msisdnselected  = tile.getAttribute("data-msisdn") || "";
				  var svcKeyTile      = getServiceKeyFromTile(tile); // Id (QLI-####) for new service, else MSISDN

				  var origPriceText = (tile.querySelector(".vha-ign-sec-orig-price") ? tile.querySelector(".vha-ign-sec-orig-price").textContent : "");
				  var origPrice     = parseFloat(String(origPriceText).replace(/[^\d.]+/g, ""));
				  var overrideOrigPrice = (isFinite(origPrice) ? origPrice : undefined);

				  var prodselected =
					(["Voice","NBN","MBB","Fixed Wireless","Vision","Opticomm"].indexOf(svcCategory) > -1)
					  ? ((tile.querySelector(".plan-name") ? tile.querySelector(".plan-name").textContent : "") || "").trim()
					  : ((tile.querySelector(".device") ? tile.querySelector(".device").textContent : "") || "").trim();

				  // ---- 3) Normalize Pick & Mix bundles input ----
				  var pickAndMixArray =
					Array.isArray(Bundles) ? Bundles :
					(Bundles && Array.isArray(Bundles.PickAndMix)) ? Bundles.PickAndMix : [];

				  // Filter PM groups for this MSISDN (existing) or allow Dummy (new service flow)
				  
						const selectedGroups = pickAndMixArray.filter(g =>
						  (String(g.MSISDN) === String(msisdnselected)) ||
						  (msisdnselected === "Dummy" && String(g.MSISDN) === "Dummy")
						);


				  // ---- 4) Use the single Pick & Mix bundle ----
				  var pmBundle = ensurePMBundleExists(); // {BundleName:"PickAndMix", BundleSelection:"Select", ...}

				  // ---- 5) Iterate groups → add item for Select or Not Interested ----
				  for (var gi=0; gi<selectedGroups.length; gi++) {
					var group   = selectedGroups[gi];
					var details = Array.isArray(group.PickAndMixDetails) ? group.PickAndMixDetails : [];
					var skus    = Array.isArray(group.PickAndMixSKUs)    ? group.PickAndMixSKUs    : [];

					// Helper: find matching detail by tile label
					var pmDetail = details.find(function(d){ 
									var dLabel = (d.Label || "").trim();
									  var dBundle = ((d.BundleName || "")).trim();
									  return (dLabel === prodselected) &&
											 (!tileSrcBundle || dBundle === tileSrcBundle);
									 });
					if (!pmDetail) continue;

					// Carry InteractionId from selected detail
					cartJSON.bundles[0].InteractionId = pmDetail.InteractionID || cartJSON.bundles[0].InteractionId || "";

					// ---- 5a) Find or create the service in Pick & Mix (service-centric) ----
					var resultSvc = findPickAndMixServiceByKey(cartJSON, svcKeyTile);
					var service   = resultSvc.service;
					if (!service) {
					  var isIdKey = String(svcKeyTile).startsWith("QLI-"); // new service
					  var msisdn  = isIdKey ? "Dummy" : (group.MSISDN || msisdnselected || "New Service");

					  service = createBaseService({
						MSISDN: msisdn,
						PropName: pmDetail.PropName || "",
						PropSAMID: pmDetail.SAM_Product_ID || ""
					  });
					  if (isIdKey) service.Id = svcKeyTile;

					  pmBundle.services.push(service);
					}

					// ---- 5b) Build item payload (Plan/Device/AddOn/Secondary/Accessory) ----
					var itemType   = mapCategoryToItem(pmDetail.Category || "", pmDetail.SubCategory || "");
					var tileProdId = String(tile.getAttribute("data-product-id") || "").trim();
					var matchedSku = (Array.isArray(skus) && skus.find(function(s){ return String(s.SKU) === tileProdId; }))
									 || (skus && skus[0]) || null;

					var builtItem  = createService(tile, itemType, pmDetail, matchedSku, overrideOrigPrice);

					// ---- 5c) Set Action depending on sTileSelect ----
					if (sTileSelect === "Not Interested") {
					  builtItem.Action = "Not Interested";
					} else {
					  // "Select" path: we also populate offers service-centrically
					  updatePicknMixOffers((hardBundlesJson ? hardBundlesJson.PickAndMixOffers : []), pmDetail.Discount_SAMID,pmDetail.BundleName);
					}

					// ---- 5d) Dedup & insert into service bucket ----
					/*var uniqueName = builtItem ? (builtItem.Name || pmDetail.Label) : pmDetail.Label;
					if (!Array.isArray(service[itemType])) service[itemType] = [];
					var exists = service[itemType].some(function(i){ return (i.Name || i.Label) === uniqueName; });
					if (!exists) {
					  service[itemType].push(builtItem);
					}*/
					
					if (!Array.isArray(service[itemType])) service[itemType] = [];
					var uniqueName = builtItem ? (builtItem.Name || pmDetail.Label) : pmDetail.Label;
					var uniqueBundle = builtItem ? builtItem.ItmBundleName : (pmDetail.BundleName || "");
					var exists = service[itemType].some(function(serexit){
					  var iName = (serexit.Name || serexit.Label);
					  var iBundle = (serexit.ItmBundleName || "");
					  return iName === uniqueName && iBundle === uniqueBundle;
					});
					if (!exists) {
					  service[itemType].push(builtItem);
					}

				  }

				  return cartJSON;
				}


                function mapCategoryToItem(category, subcategory) {
                    if (["plan", "voice"].includes(subcategory.toLowerCase())) {
                        return "PlanItem";
                    } else if (["device", "handset", "modem", "tablet"].includes(category.toLowerCase())) {
                        return "DeviceItem";
                    } else if (["mobile add ons", "home internet add ons", "device add ons"].includes(category.toLowerCase())) {
                        return "AddonItem";
                    } else if (["wearable"].includes(category.toLowerCase())) {
                        return "SDItem";
                    } else if (["accessory"].includes(category.toLowerCase())) {
                        return "AccItem";
                    } else {
                        return "DeviceItem";
                    }
                }
                // Update service factory
                function createService(tile, category, item, SKU0, payTermPrice) {//Kovid 02/12/2025: Added paymentprice
                    switch (category) {
                        case "PlanItem":
                            return {
                                "Name": item.Label,
                                    "Type": "Plan",
                                    "Category": item.Category,
                                    "Action": "Select",
                                    //"ProdIntegrationId": item.ProdIntegrationId,
                                    "OrigPrice": parseFloat(item.SSJ_Price || 0).toFixed(2),
                                    "Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
                                    "DiscountPrice": Math.max(0, parseFloat(item.SSJ_Price || 0) - parseFloat(item.Discount_RewardValue || 0)).toFixed(2),
                                    "OfferName": item.Discount_ProductName,
                                    "SAMProductID": item.SAM_Product_ID || "NA",
								     "ItmBundleName":item.BundleName
                            };

                        case "DeviceItem":
                            return createDeviceService(tile, item, "Handset", SKU0, payTermPrice);

                        case "SDItem":
                            return createDeviceService(tile, item, "Wearable", SKU0, payTermPrice);
                        case "AccItem":
                            return {
                                "Name": item.Label,
                                    "Type": "Accessory",
                                    "Category": item.Category,
                                    "Action": "Select",
									"Item_Code": SKU0.SKU,
                                   // "ProdIntegrationId": SKU0.SKU,
                                    "OrigPrice": parseFloat((Number.isFinite(payTermPrice) ? payTermPrice : (SKU0.SSJ_Price || 0))).toFixed(2),//Kovid 02/12/2025: Updated for Payment Term
                                    "Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
                                    "DiscountPrice": Math.max(0,parseFloat(Number.isFinite(payTermPrice) ? payTermPrice : (SKU0.SSJ_Price || 0))- parseFloat(item.Discount_RewardValue || 0) ).toFixed(2),//Kovid 02/12/2025: Updated for Payment Term
                                    "TotalPrice": parseFloat(item.TotalPrice || 0).toFixed(2),
                                    "OfferName": item.Discount_ProductName,
                                    "SAMProductID": item.SAM_Product_ID || "NA",
								    "ItmBundleName":item.BundleName
                            };

                        case "AddonItem":
                            return {
                                "Name": item.Label,
                                    "Type": "Addon",
                                    "Category": item.Category,
                                    "Action": "Select",
									"Item_Code": "",
                                   // "ProdIntegrationId": SKU0.SKU,
                                    //"ProdIntegrationId": item.ProdIntegrationId,
                                    "OrigPrice": parseFloat(item.SSJ_Price || 0).toFixed(2),
                                    "Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
                                    "DiscountPrice": Math.max(0, parseFloat(item.SSJ_Price || 0) - parseFloat(item.Discount_RewardValue || 0)).toFixed(2),
                                    "TotalPrice": parseFloat(item.TotalPrice || 0).toFixed(2),
                                    "OfferName": item.Discount_ProductName,
                                    "SAMProductID": item.SAM_Product_ID || "NA",
								     "ItmBundleName":item.BundleName
                            };

                        default:
                            return {
                                "Name": item.Label,
                                    "Type": item.Category,
                                    "Category": item.Category,
                                    "Action": "Select",
									"Item_Code": SKU0.SKU,
                                   // "ProdIntegrationId": SKU0.SKU,
                                    //"ProdIntegrationId": item.ProdIntegrationId,
                                    "OrigPrice": parseFloat(item.SSJ_Price || 0).toFixed(2),
                                    "Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
                                    "DiscountPrice": Math.max(0, parseFloat(item.SSJ_Price || 0) - parseFloat(item.Discount_RewardValue || 0)).toFixed(2),
                                    "TotalPrice": parseFloat(item.TotalPrice || 0).toFixed(2),
                                    "OfferName": item.Discount_ProductName,
                                    "SAMProductID": item.SAM_Product_ID || "NA",
								      "ItmBundleName":item.BundleName
                            };
                    }
                }
				
				//Updated code
                function createDeviceService(tile, item, category, SKU0, payTermPrice) {
                    switch (category) {
                        case "Handset":
                            return {
                                "Name": item.Label,
                                    "Type": "Device",
                                    "Category": item.Category,
                                    "Action": "Select",
									"Item_Code": SKU0.SKU,
									"UI_Capacity": SKU0.Storage, // dropdown
									"UI_Color": SKU0.Color,       // dropdown
									"DeviceTerm": item.ValidMPPTerm,
									"OrigPrice": parseFloat((Number.isFinite(payTermPrice) ? payTermPrice : (SKU0.SSJ_Price || 0))).toFixed(2),//Kovid 02/12/2025: Updated for Payment Term
									"Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
									"DiscountPrice": Math.max(0,parseFloat(Number.isFinite(payTermPrice) ? payTermPrice : (SKU0.SSJ_Price || 0))- parseFloat(item.Discount_RewardValue || 0) ).toFixed(2),//Kovid 02/12/2025:Updated for Payment Term
									"TotalPrice": parseFloat(SKU0.TotalPrice || 0).toFixed(2),
                                    "SAMProductID": item.SAM_Product_ID || "NA",
								    "OfferName": item.Discount_ProductName,
								    "ItmBundleName":item.BundleName
                            };
                        case "Wearable":
                            return {
                                "Name": item.Label,
                                    "Type": "Secondary Device",
                                    "Category": item.Category,
                                    "Action": "Select",
                                    "Item_Code": SKU0.SKU,
									"UI_CaseSize": SKU0.CaseSize, // dropdown
									"Color": SKU0.Color,       // dropdown
									"UI_Band": SKU0.Band,       // dropdown
									"UI_BandSize": SKU0.BandSize,       // dropdown
									"DeviceTerm": item.ValidMPPTerm,
									"OrigPrice": parseFloat((Number.isFinite(payTermPrice) ? payTermPrice : (SKU0.SSJ_Price || 0))).toFixed(2),//Kovid 02/12/2025: Updated for Payment Term
									"Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
									"DiscountPrice": Math.max(0,parseFloat(Number.isFinite(payTermPrice) ? payTermPrice : (SKU0.SSJ_Price || 0))- parseFloat(item.Discount_RewardValue || 0) ).toFixed(2),//Kovid 02/12/2025: Updated for Payment Term
									"TotalPrice": parseFloat(SKU0.TotalPrice || 0).toFixed(2),
                                    "SAMProductID": item.SAM_Product_ID || "NA",
								    "OfferName": item.Discount_ProductName,
								     "ItmBundleName":item.BundleName
                            };
                    }
                }

                function createBaseService(bundle) {
                    return {
                        Action: "Add",
                        CartStatus: "addedToCart",
                        Id: (bundle.MSISDN == "Dummy" ? "QLI-" + Math.floor(1000 + Math.random() * 9000) : "Null"),
                        MSISDN: (bundle.MSISDN == "Dummy"? "New Service" : bundle.MSISDN),
                        PropositionName: bundle.PropName || "",
                        PropSAMId: bundle.PropSAMID || "",
                        PlanItem: [],
                        DeviceItem: [],
                        SDItem: [],
                        AccItem: [],
                        AddonItem: [],
                        offers: [],
                        mspOffers: {}
                    };
                }
				
				//Kovid: Added to update cartJSON with dropdown changes(Updated code)
				function updateJsonDropdowns(cartJSON, pendingUpdates){
					if (!cartJSON?.bundles) return cartJSON;
					pendingUpdates.forEach(update => {
						cartJSON.bundles[0].Bundle.forEach(bundle => {
						  bundle.services.forEach(service => {
							service.DeviceItem.forEach(device => {
							  // Check for match: msisdn, bundleId, category
							  let match =
								(service.MSISDN === update.MSISDN) &&
								//(bundle.BundleId === update.BundleId) &&
								(device.Category === update.Category);
					 
							  if (match) {
								// Map values from pendingUpdates into device
								Object.keys(update).forEach(key => {
								  if (key !== "MSISDN" && key !== "Category") {
									device[key] = update[key];
								  }
								});
							  }
							});
							service.SDItem.forEach(device => {
							  // Check for match: msisdn, bundleId, category
							  let match =
								(service.MSISDN === update.MSISDN) &&
								//(bundle.BundleId === update.BundleId) &&
								(device.Category === update.Category);
					 
							  if (match) {
								// Map values from pendingUpdates into device
								Object.keys(update).forEach(key => {
								  if (key !== "MSISDN" && key !== "Category") {
									device[key] = update[key];
								  }
								});
							  }
							});
						  });
						});
					});
				}
				
				//Kovid 02/12/2025:Added to update offers for PicknMix

		/*	function updatePicknMixOffers(picknMixOffers,Discount_SAMID) {
			  var offersArr = Array.isArray(picknMixOffers) ? picknMixOffers : [];
			  offersArr.forEach(function(offer){
				var bundle = ensurePMBundleExists(); // only the single Pick & Mix bundle
				(bundle.services || []).forEach(function(service){
				  var svcKey = getServiceKeyFromService(service);
				  var isNew  = String(svcKey).startsWith("QLI-") || service.MSISDN === "Dummy";
				  if ( ((service.MSISDN === offer.MSISDN) || (isNew && offer.MSISDN == "")) &&
					   Discount_SAMID == offer.SAM_Product_ID ) {
					service.offers = service.offers || [];
					var payTerm = offer.ValidPaymentTerm || "";
					var terms = payTerm.split(",").map(Number).filter(function(x){ return !Number.isNaN(x); });
					var maxTerm = terms.length ? Math.max.apply(null, terms) : (offer.RewardTerm || 0);
					var filteredOffer = {
					  Category: offer.Category,
					  OfferName: offer.Discount_ProductName,
					  DataGB: offer.Data_Allowance_National_GB,
					  InteractionID: offer.InteractionID,
					  IsDisplayOffer: offer.IsDisplayOffer,
					  Label: offer.Label,
					  RewardTerm: offer.RewardTerm,
					  RewardValue: offer.RewardValue,
					  Product_ID: offer.SAM_Product_ID,
					  SubCategory: offer.SubCategory,
					  Term: maxTerm
					};
					var exists = service.offers.some(function(o){ return o.OfferName === filteredOffer.OfferName && o.Product_ID === filteredOffer.Product_ID; });
					if (!exists) service.offers.push(filteredOffer);
				  }
				});
			  });
			}*/
			
			function updatePicknMixOffers(picknMixOffers, ProductSAMID, TargetBundleName) {
			  var offersArr = Array.isArray(picknMixOffers) ? picknMixOffers : [];
			  var bundle = ensurePMBundleExists(); // single Pick & Mix bundle

			  // Normalize bundle strings once for consistent match
			  var targetBundle = String(TargetBundleName || "").trim().toLowerCase();

			  offersArr.forEach(function(offer){
				// --- 1) Product match (primary key) ---
				if (String(offer.SAM_Product_ID) !== String(ProductSAMID)) return;

				// --- 2) Bundle match (from offer feed vs item bundle) ---
				var offerBundle = String((offer.BundleName ||"")).trim().toLowerCase();
				if (targetBundle && offerBundle && offerBundle !== targetBundle) return;

				// --- 3) Attach to eligible services only ---
				(bundle.services || []).forEach(function(service){
				  var svcKey = getServiceKeyFromService(service);
				  var isNew  = String(svcKey).startsWith("QLI-") || service.MSISDN === "Dummy";

				  // Existing service must match offer.MSISDN; new service accepts empty offer.MSISDN
				  var svcOk  = (service.MSISDN === offer.MSISDN) ||
							   (isNew && (offer.MSISDN == "" || offer.MSISDN == null));
				  if (!svcOk) return;

				  // --- 4) Compose the offer payload ---
				  service.offers = service.offers || [];
				  var payTerm = offer.ValidPaymentTerm || "";
				  var terms = payTerm.split(",").map(Number).filter(function(x){ return !Number.isNaN(x); });
				  var maxTerm = terms.length ? Math.max.apply(null, terms) : (offer.RewardTerm || 0);

				  var filteredOffer = {
					Category:       offer.Category,
					OfferName:      offer.Discount_ProductName,
					DataGB:         offer.Data_Allowance_National_GB,
					InteractionID:  offer.InteractionID,
					IsDisplayOffer: offer.IsDisplayOffer,
					Label:          offer.Label,
					RewardTerm:     offer.RewardTerm,
					RewardValue:    offer.RewardValue,
					Product_ID:     offer.SAM_Product_ID,
					SubCategory:    offer.SubCategory,
					Term:           maxTerm,
					// Stamp the source bundle name from the offer feed
					ItmBundleName:  offer.BundleName
				  };

				  // --- 5) Dedupe by (OfferName + Product_ID + BundleName) ---
				  var exists = service.offers.some(function(o){
					return o.OfferName === filteredOffer.OfferName &&
						   o.Product_ID === filteredOffer.Product_ID &&
						   String(o.BundleName || "") === filteredOffer.BundleName;
				  });
				  if (!exists) service.offers.push(filteredOffer);
				});
			  });
			}

			function enforceSinglePlanSelection(tile) {
			  // Guard: only for plan tiles
			  if (!tile || !tile.classList.contains('plan-tile')) return;

			  const svcKeyTile = getServiceKeyFromTile(tile);

			  // UI: unselect other plan tiles for the same service in the same active tab
			  const parentTab = tile.closest('.vha-ign-tab.active');
			  if (parentTab) {
				parentTab.querySelectorAll('.plan-tile .select-btn.selected').forEach(btn => {
				  const otherTile = btn.closest('.plan-tile');
				  if (otherTile && otherTile !== tile) {
					const otherKey = getServiceKeyFromTile(otherTile);
					if (String(otherKey) === String(svcKeyTile)) {
					  // UI reset
					  btn.classList.remove('selected');
					  btn.style.backgroundColor = '#fff';
					  btn.textContent = 'Select';
					  // JSON: remove the previously selected plan item
					  removeItemFromPickAndMix(cartJSON, otherTile);
					}
				  }
				});
			  }

			  // JSON: clear existing PlanItem(s) for this service only (do not touch devices/add-ons/etc.)
			  const { service } = findPickAndMixServiceByKey(cartJSON, svcKeyTile);
			  if (service && Array.isArray(service.PlanItem)) {
				service.PlanItem.splice(0, service.PlanItem.length);
			  }
			}
			// Remove offers in a service for a specific product SAM and optional bundle
			function removeOffersForProduct(service, productSAMID, bundleNameOpt) {
			  if (!service || !Array.isArray(service.offers)) return;

			  var bn = (bundleNameOpt || "").trim().toLowerCase();
			  service.offers = service.offers.filter(function(o){
				var sameProduct = (String(o.OfferName) === String(productSAMID));
				var bundleMatch = (bn ? (String(o.ItmBundleName || "").trim().toLowerCase() === bn) : true);
				// Keep offers that do not match the product/bundle; remove matching ones
				return !(sameProduct && bundleMatch);
			  });
			}

				
			  // Prefer Id (QLI-####) for uniqueness; fall back to MSISDN for existing services
			  function getServiceKeyFromService(service) {
				return (service && service.Id && service.Id !== "Null") ? service.Id : ((service && service.MSISDN) ? service.MSISDN : "");
			  }

			  // Tiles carry data-svc-key; fall back to MSISDN if not present
			  function getServiceKeyFromTile(tile) {
				return (tile.getAttribute("data-svc-key") || tile.getAttribute("data-msisdn") || "");
			  }

			  // Single canonical Pick & Mix bundle name + selection
			  const PM_BUNDLE_NAME      = "PickAndMix";
			  const PM_BUNDLE_SELECTION = "Select";

			  // Ensure the ONE Pick & Mix bundle exists and return it
			  function ensurePMBundleExists() {
				if (!cartJSON || !Array.isArray(cartJSON.bundles)) {
				  cartJSON = { bundles: [{ InteractionId: "", Bundle: [] }] };
				}
				if (!cartJSON.bundles[0]) {
				  cartJSON.bundles[0] = { InteractionId: "", Bundle: [] };
				}
				if (!Array.isArray(cartJSON.bundles[0].Bundle)) {
				  cartJSON.bundles[0].Bundle = [];
				}
				var bundleObj = cartJSON.bundles[0].Bundle.find(function(b){
				  return b.BundleCategory === "PickAndMix" &&
						 b.BundleSelection === PM_BUNDLE_SELECTION &&
						 b.BundleName      === PM_BUNDLE_NAME;
				});
				if (!bundleObj) {
				  bundleObj = {
					BundleId: "",
					BundleName: PM_BUNDLE_NAME,
					BundleSelection: PM_BUNDLE_SELECTION,
					BundleCategory: "PickAndMix",
					services: []
				  };
				  cartJSON.bundles[0].Bundle.push(bundleObj);
				}
				return bundleObj;
			  }

			  // Find a service ONLY within the single Pick & Mix bundle
			  function findPickAndMixServiceByKey(cartJSON, svcKey) {
				var bundle = ensurePMBundleExists();
				var svc = (bundle.services || []).find(function(s){
				  return String(getServiceKeyFromService(s)) === String(svcKey);
				});
				return { service: svc, bundle: bundle };
			  }

			  // Pre-create a new-service shell inside Pick & Mix using Id (MSISDN remains "Dummy")
			  function ensurePickAndMixServiceShellById(serviceId) {
				var bundleObj = ensurePMBundleExists();
				var service = (bundleObj.services || []).find(function(s){ return s.Id === serviceId; });
				if (!service) {
				  service = createBaseService({ MSISDN: "Dummy", PropName: "", PropSAMID: "" });
				  service.Id = serviceId;
				  bundleObj.services.push(service);
				}
			  }

			  // Utility: is service empty of items?
			  function isServiceEmpty(service) {
				var buckets = ["PlanItem","DeviceItem","SDItem","AccItem","AddonItem"];
				return buckets.every(function(b){ return !Array.isArray(service[b]) || service[b].length === 0; });
			  }

			  // Resolve item bucket key from tile (PlanItem / DeviceItem / SDItem / AccItem / AddonItem)
			  function getItemTypeFromTile(tile) {
				var cat = (tile.getAttribute("data-category") || "").toLowerCase();
				var isPlan = tile.classList.contains("plan-tile");
				return mapCategoryToItem((cat || ""), (isPlan ? "plan" : (cat || "")));
			  }

		  // Create/Update item inside the single Pick & Mix bundle, per service; set Action
		  function updateItemActionInPickAndMix(cartJSON, tile, desiredAction) {
			var bundleObj = ensurePMBundleExists();
			var svcKeyTile = getServiceKeyFromTile(tile);
			var result = findPickAndMixServiceByKey(cartJSON, svcKeyTile);
			var service = result.service;

			// If service missing, create a shell (Id => Dummy MSISDN)
			if (!service) {
			  var isIdKey = String(svcKeyTile).startsWith("QLI-");
			  var msisdn  = isIdKey ? "Dummy" : (tile.getAttribute("data-msisdn") || "New Service");
			  service = createBaseService({ MSISDN: msisdn, PropName: "", PropSAMID: "" });
			  if (isIdKey) service.Id = svcKeyTile;
			  bundleObj.services.push(service);
			}

			var svcCategory  = tile.getAttribute("data-category") || "";
			var tileSrcBundle = (tile.getAttribute("data-src-bundle") || "").trim();
			var prodselected =
			  ["Voice","NBN","MBB","Fixed Wireless","Vision","Opticomm"].indexOf(svcCategory) > -1
				? (tile.querySelector(".plan-name") ? tile.querySelector(".plan-name").textContent.trim() : "")
				: (tile.querySelector(".device")    ? tile.querySelector(".device").textContent.trim()    : "");

			var itemType = getItemTypeFromTile(tile);
			if (!Array.isArray(service[itemType])) service[itemType] = [];

			var item = service[itemType].find(function(i){ //return (i.Name || i.Label) === prodselected; 
					var iLabel = (i.Label || "").trim();
					 var iBundle = ((i.BundleName ||"")).trim();
					  return (iLabel === prodselected) &&
							 (!tileSrcBundle || iBundle === tileSrcBundle);
			});
			if (!item) {
				  if (desiredAction !== "Not Interested") return;
			  // Build a minimal item from current tile context if missing
			  var msisdnselected = tile.getAttribute("data-msisdn") || "";
			  var pickAndMixArray = (hardBundlesJson && Array.isArray(hardBundlesJson.PickAndMix)) ? hardBundlesJson.PickAndMix : [];
			  var selectedGroups = pickAndMixArray.filter(function(g){
				return String(g.MSISDN) === String(msisdnselected) || msisdnselected === "Dummy";
			  });

			  var pmDetail = null, matchedSku = null;
			  for (var gi = 0; gi < selectedGroups.length; gi++) {
				var group = selectedGroups[gi];
				var d = Array.isArray(group.PickAndMixDetails) ? group.PickAndMixDetails : [];
				var s = Array.isArray(group.PickAndMixSKUs)    ? group.PickAndMixSKUs    : [];
			//	pmDetail  = d.find(function(dd){ return ((dd.Label || "").trim() === prodselected); }) || pmDetail;
				  pmDetail = d.find(function(dd){ 
									var dLabel = (dd.Label || "").trim();
									  var dBundle = ((dd.BundleName || "")).trim();
									  return (dLabel === prodselected) &&
											 (!tileSrcBundle || dBundle === tileSrcBundle);
									 });
				var tileProdId = String(tile.getAttribute("data-product-id") || "").trim();
				matchedSku = (Array.isArray(s) && s.find(function(x){ return String(x.SKU) === tileProdId; })) || (s && s[0]) || matchedSku;
				if (pmDetail) break;
			  }
			  var text = (tile.querySelector(".vha-ign-sec-orig-price") ? tile.querySelector(".vha-ign-sec-orig-price").textContent : "");
			  var n    = parseFloat(String(text).replace(/[^\d.]+/g, ""));
			  var overrideOrigPrice = (isFinite(n) ? n : undefined);
          		  item = createService(tile, itemType, (pmDetail || { Label: prodselected, Category: svcCategory }), matchedSku, overrideOrigPrice);
			  service[itemType].push(item);
			}
			item.Action = desiredAction; // "Select" or "NotInterested"
		//	var productSAM = (pmDetail ? pmDetail.SAM_Product_ID : (item && item.SAMProductID)) || "";
		    var productSAM = (pmDetail ? pmDetail.Discount_ProductName : "");
			var itemBn     = (pmDetail ? (pmDetail.BundleName ||"") : (item && item.BundleName) || "");
			removeOffersForProduct(service, productSAM, itemBn);

		  }

		  // Remove item; if service becomes empty -> remove service; if bundle empty -> remove bundle
		  function removeItemFromPickAndMix(cartJSON, tile) {
			var bundleObj = ensurePMBundleExists();
			var svcKeyTile = getServiceKeyFromTile(tile);
			var result = findPickAndMixServiceByKey(cartJSON, svcKeyTile);
			var service = result.service;
			if (!service) return;

			var svcCategory  = tile.getAttribute("data-category") || "";
			var tileSrcBundle = (tile.getAttribute("data-src-bundle") || "").trim();
			var prodDeselected =
			  ["Voice","NBN","MBB","Fixed Wireless","Vision","Opticomm"].indexOf(svcCategory) > -1
				? (tile.querySelector(".plan-name") ? tile.querySelector(".plan-name").textContent.trim() : "")
				: (tile.querySelector(".device")    ? tile.querySelector(".device").textContent.trim()    : "");

			var itemType = getItemTypeFromTile(tile);
			var bucket   = Array.isArray(service[itemType]) ? service[itemType] : null;
			if (bucket) {
			  var idx = bucket.findIndex(function(i){ //return (i.Label) === prodDeselected; 
			  
					var iLabel = (i.Name || "").trim();
					 var iBundle = ((i.ItmBundleName ||"")).trim();
					  return (iLabel === prodDeselected) &&
							 (!tileSrcBundle || iBundle === tileSrcBundle);

			  });
			  
			var removedItem = (bucket && bucket[idx]) || null; 

			var removedProductName = (removedItem && (removedItem.OfferName)); 
																		 	  
			var removedBundleName = (removedItem && removedItem.ItmBundleName) || (tile.getAttribute("data-src-bundle") || "");

			// Remove offers associated with that product & bundle from this service
			removeOffersForProduct(service, removedProductName, removedBundleName);

			  if (idx > -1) bucket.splice(idx, 1);
			}
			if (isServiceEmpty(service)) {
			  var si = bundleObj.services.findIndex(function(s){ return s === service; });
			  if (si > -1) bundleObj.services.splice(si, 1);
			}
			if (!bundleObj.services || bundleObj.services.length === 0) {
			  var bi = cartJSON.bundles[0].Bundle.findIndex(function(b){
				return b.BundleCategory === "PickAndMix" &&
					   b.BundleSelection === PM_BUNDLE_SELECTION &&
					   b.BundleName      === PM_BUNDLE_NAME;
			  });
			  if (bi > -1) cartJSON.bundles[0].Bundle.splice(bi, 1);
			}
		  }
		  
		function setNewServiceContext(newServiceId) {
		  // Use this when user clicks "Add new service"
		  SiebelApp.S_App.sServiceId = newServiceId; // key for new service
		  SiebelApp.S_App.sMSISDN    = 'NewService'; // UI flag and PM data = Dummy
		}

		function clearServiceContextIfNotNew() {
		  // Call this whenever we are in an existing service context
		  if (SiebelApp.S_App.sMSISDN !== 'NewService') {
			SiebelApp.S_App.sServiceId = null;
		  }
		}

		function currentServiceKey(msisdn) {
		  // Decide which key tiles should use
		  // New service: use sServiceId; Existing: use real MSISDN
		  return (msisdn === 'NewService' || msisdn === 'Dummy')
			? (SiebelApp.S_App.sServiceId || 'Dummy')
			: (msisdn || '');
		}

			function fallbackToHighPriorityMSISDN() {
			  // Choose a safe MSISDN after removing a new service or cancelling
			  var arr = (hardBundlesJson && Array.isArray(hardBundlesJson.PickAndMix))
				? hardBundlesJson.PickAndMix : [];
			  if (arr.length) {
				var best = arr.reduce(function (b, c) {
				  return (c.SubscriptionPriority < b.SubscriptionPriority) ? c : b;
				});
				SiebelApp.S_App.sMSISDN = best.MSISDN;
			  } else {
				SiebelApp.S_App.sMSISDN = ''; // nothing to fall back to
			  }
			}
	
				
                function removePaMJson(cartJSON, tile, BundleCategory) {
                    if (!cartJSON || !cartJSON.bundles[0]) {
                        return cartJSON; // nothing to do
                    }
                    //check if service exist
                    if (cartJSON.bundles[0].Bundle) {
                        const svcCategory = tile.getAttribute("data-category").trim();
                        const msisdnRemove = tile.getAttribute("data-msisdn");
                        let prodDeselected = "";
                        if (svcCategory === "Voice" || svcCategory === "NBN" || svcCategory === "MBB" || svcCategory === "Fixed Wireless" || svcCategory === "Vision" || svcCategory === "Opticomm") {
                            prodDeselected = tile.querySelector(".plan-name").textContent.trim();
                        } else {
                            prodDeselected = tile.querySelector(".device").textContent.trim();
                        }
                        const bundleIndex = cartJSON.bundles[0].Bundle.findIndex(b => b.BundleCategory === BundleCategory && b.BundleSelection === "Select");
                        if (bundleIndex !== -1) {
                            const svcIndex = cartJSON.bundles[0].Bundle[bundleIndex].services.findIndex(c => c.MSISDN === msisdnRemove);
                            let svcType = "";
                            //check if service exist
                            if (cartJSON.bundles[0].Bundle[bundleIndex].services[svcIndex]) {
                                if (svcCategory === "NBN" || svcCategory === "Voice" || svcCategory === "MBB" || svcCategory === "Fixed Wireless" || svcCategory === "Vision" || svcCategory === "Opticomm") {
                                    svcType = cartJSON.bundles[0].Bundle[bundleIndex].services[svcIndex].PlanItem;
                                } else if (svcCategory === "Mobile add ons" || svcCategory === "Dome internet add ons" || svcCategory === "Device add ons") {
                                    svcType = cartJSON.bundles[0].Bundle[bundleIndex].services[svcIndex].AddonItem;
                                } else if (svcCategory === "Wearable") {
                                    svcType = cartJSON.bundles[0].Bundle[bundleIndex].services[svcIndex].SDItem;
                                } else if (svcCategory === "Accessory") {
                                    svcType = cartJSON.bundles[0].Bundle[bundleIndex].services[svcIndex].AccItem;
                                } else {
                                    svcType = cartJSON.bundles[0].Bundle[bundleIndex].services[svcIndex].DeviceItem;
                                }

                                for (var a = 0; a <= svcType.length - 1; a++) {
                                    if (svcType[a].Name === prodDeselected) {
                                        svcType.splice(a, 1);
                                    }
                                }
                            }
                        }
                    }
                }

                return VHA_Customized_recommendations_AppletPR;
            }());
            return "SiebelAppFacade.VHA_Customized_recommendations_AppletPR";
        })
}