if (typeof(SiebelAppFacade.VHASSJNavigationPR) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.VHASSJNavigationPR");
    define("siebel/custom/VHASSJNavigationPR", ["siebel/jqgridrenderer", "siebel/custom/VHASSJValidations"],
        function() {
            SiebelAppFacade.VHASSJNavigationPR = (function() {

                function VHASSJNavigationPR(pm) {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(VHASSJNavigationPR, SiebelAppFacade.JQGridRenderer);

                var currentTask;
                const tasks = {
                    "Connect Postpay": [
                        "Customer Details",
                        "ID Details",
                        "Credit Check",
                        "Billing Details",
                        "Coverage check",
                        "Proposition",
                        "Prepayment and sharing",
                        "Order review",
                        "Make a prepayment"
                    ]
                };

                function addCustomButton() {
                    var ele = $(".siebui-task-step").find(".fancytree-title");
                    var lastVisitedStep = $(ele).last().text();
                    var steps = tasks[currentTask];
                    var currentStepName = SiebelApp.S_App.GetActiveView().GetTaskStepTitle();
                    var currentIndex = steps.findIndex(s => currentStepName.includes(s));
                    var lastIndex = steps.findIndex(s => lastVisitedStep.includes(s));

                    //Next button
                    $(".customNextButton").parent().remove();
                    var nextDiv = $(".Playbarnext");
                    var nexthtml = `<span class="siebui-applet-button"><button class="customNextButton appletButton" data-display="Next" tabindex="0" title="Next" aria-label="Next">Next</button></span>`;
                    $(nextDiv).append(nexthtml);

                    $(".customNextButton").off('click').on('click', function() {
                        nextButton(currentIndex, lastIndex);
                    });
                    $(nextDiv).find(".siebui-icon-navigatenext").hide();

                    //Previous button
                    $(".customPrevButton").parent().remove();
                    var preDiv = $(".PlaybarPrev");
                    var prevhtml = `<span class="siebui-applet-button"><button class="customPrevButton" data-display="Back" tabindex="0" title="Back" aria-label="Back">Back</button></span>`;
                    $(preDiv).append(prevhtml);

                    if (Number(currentIndex) <= 0) {
                        $(".customPrevButton").attr("disabled", "disabled");
                        $(".customPrevButton").addClass("appletButtonDis");
                    } else {
                        $(".customPrevButton").removeAttr("disabled", "disabled");
                        $(".customPrevButton").removeClass("appletButtonDis");
                    }

                    $(".customPrevButton").off('click').on('click', function() {
                        var prevIndex = Number(currentIndex) - 1;
                        if (prevIndex >= 0) {
                            var prevStepName = tasks[currentTask][prevIndex];
                            var ele = $("#SS_TaskUIPane .fancytree-title:contains('" + prevStepName + "')");
                            if ($(ele).length > 0) {
                                $(ele).click();
                            }
                        }
                    });
                    $(preDiv).find(".siebui-icon-navigateprev").hide();
                }

                function nextButton(currentIndex, lastIndex) {
                    var viewName = SiebelApp.S_App.GetActiveView().GetName();
                    if (viewName == "VF Capture Customer Details – Postpay - SSJ") {
                        requiredValidation();
                        reValidateSpecialChar();
                        contactValidation("", "", "");
                        emailValidation("", "", "");
                    } else if (viewName == "VF SSJ Customer ID Details – Postpay TBUI") {
                        var recExist = checkRecordCount("VF SSJ Capture Identification Details List Applet – Postpay TBUI");
                        if (!recExist)
                            requiredValidation();
                    } else if (viewName == "VF Connection Wizard View - Credit Check – TBUI - SSJ") {
                        requiredValidation();
                    } else if (viewName == "VHA Connection Wizard View - Billing Detail - TBUI - SSJ") {
                        requiredValidation();
                    }

                    var hasErrors = $(".FormItemVertical p[style*='color:red']").length > 0;
                    if (hasErrors) {
                        return true;
                    } else {
                        if (currentIndex < lastIndex) {
                            var newStepIndex = Number(currentIndex) + 1;
                            var newStepName = tasks[currentTask][newStepIndex];
                            var ele = $("#SS_TaskUIPane .fancytree-title:contains('" + newStepName + "')");
                            if ($(ele).length > 0) {
                                $(ele).click();
                            }
                        } else {
                            $(".Playbarnext").find(".siebui-icon-navigatenext").click();
                        }
                    }
                }

                function injectNoRecord() {
                    var appletMap = SiebelApp.S_App.GetActiveView().GetAppletMap();
                    for (var appletName in appletMap) {
                        if (appletMap.hasOwnProperty(appletName)) {
                            var appletPM = appletMap[appletName];
                            var appletFullId = appletPM.GetFullId();
                            var pm = appletPM.GetPModel();
                            var columns = pm.Get("GetListOfColumns");
                            var isListApplet = (columns && Object.keys(columns).length > 0) ? true : false;
                            if (isListApplet) {
                                var recordCount = pm.Get("GetRecordSet").length;
                                var tableBody = $("#" + appletFullId + " .ui-jqgrid-btable").find("tbody");
                                if (recordCount === 0) {
                                    $("#" + appletFullId).find(".siebui-row-counter").hide();
                                    var colCount = $("#" + appletFullId).find("table thead th:visible").length;
                                    $(tableBody).find(".NoRecord").remove();
                                    var html = "<tr class='NoRecord'><td colspan='" + colCount + "'>No records found</td></tr>";
                                    $(tableBody).append(html);
                                    SiebelApp.S_App.SetProfileAttr('RecordCount', 'No');
                                } else {
                                    $(tableBody).find(".NoRecord").remove();
                                    SiebelApp.S_App.SetProfileAttr('RecordCount', '');
                                }

                                pm.AttachPMBinding("InvokeMethod", function(methodName) {
                                    if (methodName === "WriteRecord" || methodName === "DeleteRecord" || methodName == "OnFocus") {
                                        injectNoRecord(); // Re-run for all applets
                                    }
                                }, {
                                    sequence: true,
                                    scope: this
                                });
                            }

                        }
                    }
                }

                VHASSJNavigationPR.prototype.Init = function() {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.Init.apply(this, arguments);
                }

                VHASSJNavigationPR.prototype.ShowUI = function() {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.ShowUI.apply(this, arguments);

                    $("#SS_TaskUIPane").hide();

                    $(".FormSection span").addClass("siebui-applet-title");

                    setTimeout(function() {
                        injectNoRecord();
                        addCustomButton();
                    }, 500); // Adjust delay if needed


                    currentTask = SiebelApp.S_App.GetActiveView().GetTaskViewTitle();

                    var ele = $(".siebui-task-step").find(".fancytree-title");
                    var lastVisitedStep = $(ele).last().text();

                    if (currentTask != null && tasks[currentTask]) {
                        var steps = tasks[currentTask];
                        var currentStepName = SiebelApp.S_App.GetActiveView().GetTaskStepTitle();
                        var currentStepIndex = steps.findIndex(s => currentStepName.includes(s));
                        var lastVisitedStepIndex = steps.findIndex(s => lastVisitedStep.includes(s));

                        var html = "<div id='progressBar' class='progress-container'>";

                        steps.forEach((step, index) => {

                            var circleContent = index < currentStepIndex ? '✔' : (index + 1);
                            html += `
                            <div class="step ${index < currentStepIndex ? 'completed' : ''} ${index === currentStepIndex ? 'active' : ''} ${index > currentStepIndex && index <= lastVisitedStepIndex ? 'visited' : ''}">
                              <div class="circle">${circleContent}</div>
                              <div class="label" stepid="${index}" >${step}</div>
                            </div>
                          `;

                            if (index < steps.length - 1) {
                                html += `<div class="connector ${index < currentStepIndex ? 'completed' : ''}"></div>`;
                            }
                        });

                        html += `</div>`;

                        html += `<div class="customHeading1"></div><div class="customHeading2"></div>`;
                        $("#VFSsjProgBar").empty();
                        $("#VFSsjProgBar").append(html);
                        var stepTitle = $("#progressBar .active").find(".label").text();
                        $(".customHeading1").text(stepTitle);

                        var applet = SiebelApp.S_App.GetActiveView().GetAppletMap()["VF Task Session Form Applet OUI – SSJ"];
                        var customerName = "",
                            segment = "",
                            firstName = "",
                            lastName = "";
                        if (applet) {
                            customerName = applet.GetBusComp().GetFieldValue("Customer Name");
                            segment = applet.GetBusComp().GetFieldValue("VF Customer Segment");
                        }

                        if (customerName != "" && customerName != null && customerName != undefined) {
                            lastName = customerName.split(',')[0];
                            firstName = (customerName.split(',')[1]).substring(1);
                        } else {
                            firstName = $(".FormItemVertical span:contains('First Name')").closest(".FormItemVertical").find('input').val();
                            lastName = $(".FormItemVertical span:contains('Last Name')").closest(".FormItemVertical").find('input').val();
                        }
						
						if(firstName == "" && lastName == "")
						{
							firstName = SiebelApp.S_App.GetProfileAttr("SSJFirstName");
							lastName = SiebelApp.S_App.GetProfileAttr("SSJLastName");
							var appletMap = SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Capture Customer Details Toggle Form Applet Person TBUI"];
							if(appletMap)
							{
								appletMap.GetBusComp().SetFieldValue("First Name",firstName);
								appletMap.GetBusComp().SetFieldValue("Last Name",lastName);
							}
						}
					
						
                        customerName = firstName + " " + lastName;

                        if (segment != "" && segment != null && segment != undefined)
                            customerName = customerName + " (" + segment + ")";

                        $(".customHeading2").text(customerName);

                        //Click on the previous milestone
                        $(".step").off('click').on('click', function() {
                            var stepName = $(this).find(".label").text();
                            var stepIndex = $(this).find(".label").attr("stepid");

                            if (stepIndex < currentStepIndex) {
                                var ele = $("#SS_TaskUIPane .fancytree-title:contains('" + stepName + "')");
                                if ($(ele).length > 0) {
                                    $(ele).click();
                                }
                            }
                        });
                    }
					
					/*SBABU:06-12-2025:: Added to hide pickers in base mode applets*/					
					var sEditApplet = "";
					var sBaseApplet = "";					
                    var activeView = SiebelApp.S_App.GetActiveView();
					var appletMap = activeView.GetAppletMap();
                    var sView = activeView.GetName();
					if (segment === "Consumer")
					{
						//Customer Deatils
						if (sView === "VF Capture Exst Customer Details Postpay TBUI - SSJ") {
							sBaseApplet = appletMap["VF Capture Exst Customer Details Toggle Form Applet Person TBUI - SSJ"];
							sEditApplet = appletMap["VHA SSJ Exst Capture Customer Details Toggle Form Applet Person TBUI"];
							var sEditApplet1 = appletMap["VHA SSJ Capture Existing Customer Toggle Form Applet Corporate"];							
							if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
							  $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}

							if (sEditApplet1 && typeof sEditApplet1.GetFullId === "function") {
							  $("#" + sEditApplet1.GetFullId()).hide().attr("aria-hidden", "true");
							}

						}					
						
						//Id Deatils
						if (sView == "VF SSJ Customer ID Details \u2013 Postpay TBUI") {
							$('div#CreditCheck').hide();
						}                    

						//Credit Check                    					
						if (sView === "VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") {
							sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi"];
							sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"];
							if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
							  $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}

							var sBusinessApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpY SSJ Ex"];
							if (sBusinessApplet && typeof sBusinessApplet.GetFullId === "function") {
							  $("#" + sBusinessApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}

						}
						
						//Billing Details
						if (sView === "VHA Connection Wizard View - Exist Billing Detail - TBUI - SSJ") {                      
							sEditApplet = appletMap["VHA Billing Account Address List Applet TBUI"];
							if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
							  $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}
						}
					}
					else if (segment === "Business")
					{
						//Customer Deatils
						if (sView === "VF Capture Exst Customer Details Postpay TBUI - SSJ") {
							sBaseApplet = appletMap["VF Capture Exst Customer Details Toggle Form Applet Corporate TBUI - SSJ"];
							sEditApplet = appletMap["VHA SSJ Exst Capture Customer Details Toggle Form Applet Person TBUI"];
							var sEditApplet1 = appletMap["VHA SSJ Capture Existing Customer Toggle Form Applet Corporate"];							
							if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
							  $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}
							if (sEditApplet1 && typeof sEditApplet1.GetFullId === "function") {
							  $("#" + sEditApplet1.GetFullId()).hide().attr("aria-hidden", "true");
							}									
						}	
						if (sView === "VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") {
							sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpYRSSJExi"];
							sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpY SSJ Ex"];
							
							if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
							  $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}

							var sConsumerApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"];
							
							if (sConsumerApplet && typeof sConsumerApplet.GetFullId === "function") {
								$("#" + sConsumerApplet.GetFullId()).hide().attr("aria-hidden", "true");
							  }

						}	
					}						
					/*SBABU/TULASIY:10-12-2025::Edit Button Functionality*/
					if (sView === "VF Capture Exst Customer Details Postpay TBUI - SSJ" && segment === "Business") {
							$(".vha-sfj-Editbtns").on("click", function() {		
									if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
									  $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
									}
									if (sEditApplet1 && typeof sEditApplet1.GetFullId === "function") {
									  $("#" + sEditApplet1.GetFullId()).show().attr("aria-hidden", "false");
									}
									//$("#" + sEditApplet1.GetFullId())?.show();
							});
							$('.siebui-ctrl-btn.siebui-icon-discardrecord').on("click", function() {
									if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
									  $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
									}
									if (sEditApplet1 && typeof sEditApplet1.GetFullId === "function") {
									  $("#" + sEditApplet1.GetFullId()).hide().attr("aria-hidden", "true");
									}
							});
							$('.siebui-ctrl-btn.siebui-icon-saverecord').on("click", function() {
									if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
									  $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
									}
									if (sEditApplet1 && typeof sEditApplet1.GetFullId === "function") {
									  $("#" + sEditApplet1.GetFullId()).hide().attr("aria-hidden", "true");
									}
							});
					}
					else if (sView === "VHA Connection Wizard View - Exist Billing Detail - TBUI - SSJ")
					{
								$('.vha-sfj-Editbtns button[data-display="Edit"]').on("click", function() {		
									if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
									  $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
									}
								});
					}
					else
					 {
								$(".vha-sfj-Editbtns").on("click", function() {		
									if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
									  $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
									}
									if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
									  $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
									}
								});
					}
                    $('.siebui-ctrl-btn.siebui-icon-discardrecord').on("click", function() {
                        if (sView === "VF Capture Exst Customer Details Postpay TBUI - SSJ" && segment === "Consumer") {
                            if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
							  $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
							}
							if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
							  $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}
                        }
						if (sView === "VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") {
                            if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
							  $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
							}
							if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
							  $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}
                        }
                    });
                    $('.siebui-ctrl-btn.siebui-icon-saverecord').on("click", function() {
                        if (sView === "VF Capture Exst Customer Details Postpay TBUI - SSJ" && segment === "Consumer") {
                            if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
							  $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
							}
							if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
							  $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}
                        }
						if (sView === "VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") {
                            if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
							  $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
							}
							if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
							  $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
							}
                        }
                    });
                    /*SBABU Code Ends*/
					
					
                }

                VHASSJNavigationPR.prototype.BindData = function(bRefresh) {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.BindData.apply(this, arguments);
                    injectNoRecord();
                }

                VHASSJNavigationPR.prototype.BindEvents = function() {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.BindEvents.apply(this, arguments);
                }

                VHASSJNavigationPR.prototype.EndLife = function() {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.EndLife.apply(this, arguments);
                }

                return VHASSJNavigationPR;
            }());
            return "SiebelAppFacade.VHASSJNavigationPR";
        })
}