if (typeof(SiebelAppFacade.VHASSJNavigationPR) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.VHASSJNavigationPR");
    define("siebel/custom/VHASSJNavigationPR", ["siebel/jqgridrenderer", "siebel/custom/VHASSJValidations"],
        function() {
            SiebelAppFacade.VHASSJNavigationPR = (function() {

                function VHASSJNavigationPR(pm) {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(VHASSJNavigationPR, SiebelAppFacade.JQGridRenderer);

                var currentTask, segment = "";
                var autoNavInProgress;
                var autoNavTargetIndex;

                const tasks = {
                    "Connect Postpay": [
                        "Customer details",
                        "ID details",
                        "Credit check",
                        "Billing details",
                        "Coverage check",
                        "Proposition",
                        "Prepayment and sharing",
                        "Order review",
                        "Make a prepayment"
                    ]
                };

                function addSpinner() {
                    var html =
                        `<div id="ssjLoaderOverlay">
                        <div class="spinner"></div></div>

			            <div class = "vha-ssj-keyframes"><style>
						@keyframes spin 
						{ 
						0% { transform: rotate(0deg); }
						100% { transform: rotate(360deg); }
						}</style></div>`;

                    if ($("#ssjLoaderOverlay").length === 0) {
                        $("#_swecontent").append(html);
                    }

                }

                function autoNavigateToProposition() {
                    if (autoNavInProgress) {
                        try {
                            var steps = tasks[currentTask];
                            var currentStepName = SiebelApp.S_App.GetActiveView().GetTaskStepTitle();
                            //var currentIndex = steps.findIndex(s => currentStepName.includes(s));
                            var currentIndex = steps.findIndex(s => currentStepName.toLowerCase().includes(s.toLowerCase()));

                            if (currentIndex >= autoNavTargetIndex) {
                                autoNavInProgress = false;
                                $("#ssjLoaderOverlay").css("visibility", "hidden");
                                $("#_swecontent").children().not("#ssjLoaderOverlay").css("display", "block");
                                injectNoRecord();
                                addCustomButton(currentTask);
                                addStepper(currentTask);
                                populateHeadings();
                                additionalChanges();
                                SiebelApp.S_App.SetProfileAttr("SSJInitialStart", "N");
                            } else {
                                $(".Playbarnext").find(".siebui-icon-navigatenext").click();
                                setTimeout(autoNavigateToProposition, 60);
                            }
                        } catch (e) {
                            autoNavInProgress = false;
                        }
                    }

                }

                function populateHeadings() {
                    var applet = SiebelApp.S_App.GetActiveView().GetAppletMap()["VF Task Session Form Applet OUI – SSJ"];
                    var customerName = "",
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

                    if ((firstName == "" || firstName == undefined || firstName == "undefined") && (lastName == "" || lastName == undefined || lastName == "undefined")) {
                        firstName = SiebelApp.S_App.GetProfileAttr("SSJFirstName");
                        lastName = SiebelApp.S_App.GetProfileAttr("SSJLastName");
                        var appletMap = SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Capture Customer Details Toggle Form Applet Person TBUI"];
                        if (appletMap) {
                            appletMap.GetBusComp().SetFieldValue("First Name", firstName);
                            appletMap.GetBusComp().SetFieldValue("Last Name", lastName);
                        }
                    }
                    customerName = firstName + " " + lastName;

                    if (segment != "" && segment != null && segment != undefined)
                        customerName = customerName + " (" + segment + ")";

                    $(".customHeading2").text(customerName);
                    var stepTitle = $("#progressBar .active").find(".label").text();
                    var heading1 = stepTitle;

                    if (stepTitle == "Coverage check")
                        heading1 = "Coverage checker";
                    else if (stepTitle == "Proposition")
                        heading1 = "Proposition and customise";
                    else if (stepTitle == "Prepayment and sharing")
                        heading1 = "Configure prepayment and sharing setup";

                    $(".customHeading1").text(heading1);

                    var ele = $(".vha-ssj-dialogbox");
                    if (ele.length <= 0) {
                        var html = `<div class="vha-ssj-dialogbox"></div>`;
                        $(".customHeading2").after(html);
                    }
                }

                function addStepper(currentTask) {
                    var ele = $(".siebui-task-step").find(".fancytree-title");
                    var lastVisitedStep = $(ele).last().text();
                    if (currentTask != null && tasks[currentTask]) {
                        var steps = tasks[currentTask];
                        var currentStepName = SiebelApp.S_App.GetActiveView().GetTaskStepTitle();
                        //var currentStepIndex = steps.findIndex(s => currentStepName.includes(s));
                        var currentStepIndex = steps.findIndex(s => currentStepName.toLowerCase().includes(s.toLowerCase()));
                        //var lastVisitedStepIndex = steps.findIndex(s => lastVisitedStep.includes(s));
                        var lastVisitedStepIndex = steps.findIndex(s => lastVisitedStep.toLowerCase().includes(s.toLowerCase()));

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


                        $("#VFSsjProgBar").empty();
                        $("#VFSsjProgBar").append(html);
                        var headings = `<div class="customHeading1"></div><div class="customHeading2"></div>`;
                        $("#VFSsjProgBar").after(headings);

                        //Click on the previous milestone
                        $(".step").off('click').on('click', function() {
                            var stepName = $(this).find(".label").text();
                            var stepIndex = $(this).find(".label").attr("stepid");

                            if (stepIndex < currentStepIndex) {
                                //var ele = $("#SS_TaskUIPane .fancytree-title:contains('" + stepName + "')");
                                var ele = $("#SS_TaskUIPane .fancytree-title").filter(function() {
                                    return $(this).text().toLowerCase().includes(stepName.toLowerCase());
                                });

                                if ($(ele).length > 0) {
                                    $(ele).click();
                                }
                            }
                        });
                    }

                }

                function addCustomButton(currentTask) {
                    var ele = $(".siebui-task-step").find(".fancytree-title");
                    var lastVisitedStep = $(ele).last().text();
                    var steps = tasks[currentTask];
                    var currentStepName = SiebelApp.S_App.GetActiveView().GetTaskStepTitle();
                    //var currentIndex = steps.findIndex(s => currentStepName.includes(s));
                    var currentIndex = steps.findIndex(s => currentStepName.toLowerCase().includes(s.toLowerCase()));
                    //var lastIndex = steps.findIndex(s => lastVisitedStep.includes(s));
                    var lastIndex = steps.findIndex(s => lastVisitedStep.toLowerCase().includes(s.toLowerCase()));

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
                        $(".customPrevButton").hide();
                    } else {
                        $(".customPrevButton").removeAttr("disabled", "disabled");
                        $(".customPrevButton").removeClass("appletButtonDis");
                        $(".customPrevButton").show();
                    }

                    $(".customPrevButton").off('click').on('click', function() {
                        var prevIndex = Number(currentIndex) - 1;
                        if (prevIndex >= 0) {

                            if (prevIndex == 0)
                                SiebelApp.S_App.SetProfileAttr("SSJFirstReach", "Y");

                            var prevStepName = tasks[currentTask][prevIndex];
                            //var ele = $("#SS_TaskUIPane .fancytree-title:contains('" + prevStepName + "')");
                            var ele = $("#SS_TaskUIPane .fancytree-title").filter(function() {
                                return $(this).text().toLowerCase().includes(prevStepName.toLowerCase());
                            });

                            if ($(ele).length > 0) {
                                $(ele).click();
                            }
                        }
                    });
                    $(preDiv).find(".siebui-icon-navigateprev").hide();
                }

                function nextButton(currentIndex, lastIndex) {
                    SiebelApp.S_App.SetProfileAttr("SSJFirstReach", "");
                    var viewName = normalizeText(SiebelApp.S_App.GetActiveView().GetName());
                    if (viewName == normalizeText("VF Capture Customer Details – Postpay - SSJ")) {
                        requiredValidation();
                        reValidateSpecialChar();
                        contactValidation("", "", "");
                        emailValidation("", "", "");
                    } else if (viewName == normalizeText("VF SSJ Customer ID Details – Postpay TBUI")) {
                        var recExist = checkRecordCount("VF SSJ Capture Identification Details List Applet – Postpay TBUI");
                        if (!recExist)
                            requiredValidation();
                    } else if (viewName == normalizeText("VF Connection Wizard View - Credit Check – TBUI - SSJ") || viewName == normalizeText("VHA Connection Wizard View - Billing Detail - TBUI - SSJ") || viewName == normalizeText("VF Coverage Check Details - Postpay - SSJ")) {
                        requiredValidation();
                    }

                    var hasErrors = $(".FormItemVertical p[style*='color:red']").length > 0;

                    if (viewName == normalizeText("VF Coverage Check Details - Postpay - SSJ"))
                        hasErrors = $(".CCPaddress .discussed p").length > 0;

                    if (hasErrors) {
                        return true;
                    } else {
                        if (currentIndex < lastIndex) {
                            var newStepIndex = Number(currentIndex) + 1;
                            var newStepName = tasks[currentTask][newStepIndex];
                            //var ele = $("#SS_TaskUIPane .fancytree-title:contains('" + newStepName + "')");
                            var ele = $("#SS_TaskUIPane .fancytree-title").filter(function() {
                                return $(this).text().toLowerCase().includes(newStepName.toLowerCase());
                            });

                            if ($(ele).length > 0) {
                                $(ele).click();
                            }
                        } else {
                            $(".Playbarnext").find(".siebui-icon-navigatenext").click();
                        }
                    }
                }

                function additionalChanges() {
                    /*SBABU:06-12-2025:: Added to hide pickers in base mode applets*/
                    var sEditApplet = "";
                    var sEditApplet1 = "";
                    var sBaseApplet = "";
                    var sBaseApplet1 = "";
                    var activeView = SiebelApp.S_App.GetActiveView();
                    var appletMap = activeView.GetAppletMap();
                    var sView = normalizeText(activeView.GetName());
                    var VFFinalStat = "";

                    //Customer Deatils
                    if (sView === "VF Capture Exst Customer Details Postpay TBUI - SSJ") {
                        if (segment === "Consumer") {
                            sBaseApplet = appletMap["VF Capture Exst Customer Details Toggle Form Applet Person TBUI - SSJ"];
                            sEditApplet = appletMap["VHA SSJ Exst Capture Customer Details Edit Toggle Form Applet Person TBUI"];
                            sBaseApplet1 = appletMap["VF Capture Exst Customer Details Toggle Form Applet Corporate TBUI - SSJ"];
                            if (sEditApplet && typeof sEditApplet.GetFullId === "function")
                                $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                            if (sBaseApplet1 && typeof sBaseApplet1.GetFullId === "function")
                                $("#" + sBaseApplet1.GetFullId()).hide().attr("aria-hidden", "true");
                        } else {
                            sBaseApplet = appletMap["VF Capture Exst Customer Details Toggle Form Applet Corporate TBUI - SSJ"];
                            sBaseApplet1 = appletMap["VF Capture Exst Customer Details Toggle Form Applet Person TBUI - SSJ"];
                            sEditApplet = appletMap["VHA Exst Capture Customer Details Toggle Form Applet Corporate OUI - SSJ"];
                            if (sEditApplet && typeof sEditApplet.GetFullId === "function")
                                $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                            if (sBaseApplet1 && typeof sBaseApplet1.GetFullId === "function")
                                $("#" + sBaseApplet1.GetFullId()).hide().attr("aria-hidden", "true");
                        }
                    }
                    if (sView === "VF Capture Exst Customer Details Postpay TBUI - SSJ") {
                        //Click Event on edit button
                        $(".vha-sfj-Editbtns").on("click", function() {
                            if (sBaseApplet && sBaseApplet != "" && typeof sBaseApplet.GetFullId === "function") {
                                $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                            }
                            /*
                            if (sEditApplet1 && sEditApplet1 != "" && typeof sEditApplet1.GetFullId === "function") {
                                $("#" + sEditApplet1.GetFullId()).show().attr("aria-hidden", "false");
                            }
							*/
                            if (sEditApplet && sEditApplet != "" && typeof sEditApplet.GetFullId === "function") {
                                $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                            }
                        });
                    }

                    //Id Deatils Page
                    else if (sView == "VF SSJ Customer ID Details \u2013 Postpay TBUI") {
                        $('div#CreditCheck').hide();
                    }

                    //Credit Check
                    else if (sView === normalizeText("VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer")) {
                        if (segment == "Consumer") {
                            sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi"];
                            sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"];

                        } else {
                            sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpYRSSJExi"];
                            sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpY SSJ Ex"];
                        }

                        var sBusinessApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpY SSJ Ex"];
                        if (sBusinessApplet && typeof sBusinessApplet.GetFullId === "function") {
                            $("#" + sBusinessApplet.GetFullId()).hide().attr("aria-hidden", "true");
                        }

                        var sConsumerApplet1 = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"];
                        var sConsumerApplet2 = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI Default-SSJ-Exist"];
                        var sConsumerApplet3 = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp Std-SSJ-Exist"];
                        var sConsumerApplet4 = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI O Std-SSJ-Exist"];
                        var sConsumerApplet5 = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"];
                        var sConsumerApplet6 = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Unemp-SSJ-Exist"];

                        if (sConsumerApplet1 && typeof sConsumerApplet1.GetFullId === "function") {
                            $("#" + sConsumerApplet1.GetFullId()).hide().attr("aria-hidden", "true");
                        }
                        if (sConsumerApplet2 && typeof sConsumerApplet2.GetFullId === "function") {
                            $("#" + sConsumerApplet2.GetFullId()).hide().attr("aria-hidden", "true");
                        }
                        if (sConsumerApplet3 && typeof sConsumerApplet3.GetFullId === "function") {
                            $("#" + sConsumerApplet3.GetFullId()).hide().attr("aria-hidden", "true");
                        }
                        if (sConsumerApplet4 && typeof sConsumerApplet4.GetFullId === "function") {
                            $("#" + sConsumerApplet4.GetFullId()).hide().attr("aria-hidden", "true");
                        }
                        if (sConsumerApplet5 && typeof sConsumerApplet5.GetFullId === "function") {
                            $("#" + sConsumerApplet5.GetFullId()).hide().attr("aria-hidden", "true");
                        }
                        if (sConsumerApplet6 && typeof sConsumerApplet6.GetFullId === "function") {
                            $("#" + sConsumerApplet6.GetFullId()).hide().attr("aria-hidden", "true");
                        }
                    }

                    //Billing Details
                    else if (sView === "VHA Connection Wizard View - Exist Billing Detail - TBUI - SSJ") {
                        sEditApplet = appletMap["VHA Billing Account Address List Applet TBUI"];
                        if (sEditApplet && sEditApplet != "" && typeof sEditApplet.GetFullId === "function")
                            $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                    }
                    if (sView === "VHA Connection Wizard View - Exist Billing Detail - TBUI - SSJ") {
                        $('.vha-sfj-Editbtns button[data-display="Edit"]').on("click", function() {
                            if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                            }
                        });
                    }

                    //Click Event on discard and save button
                    $('.siebui-ctrl-btn.siebui-icon-discardrecord, .siebui-ctrl-btn.siebui-icon-saverecord')
                        .on("click", function() {
                            if (sBaseApplet && sBaseApplet !== "" && typeof sBaseApplet.GetFullId === "function") {
                                $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                            }
                            /*
                            if (sEditApplet1 && sEditApplet1 !== "" && typeof sEditApplet1.GetFullId === "function") {
                            	$("#" + sEditApplet1.GetFullId()).hide().attr("aria-hidden", "true");
                            }
                            */
                            if (sEditApplet && sEditApplet !== "" && typeof sEditApplet.GetFullId === "function") {
                                $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "false");
                            }
                        });

                    $(".vha-sfj-Editbtns").on("click", function() {
                        if (sView === normalizeText("VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") && segment === "Consumer") {
                            var appletCCBaseExist = activeView.GetAppletMap()["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp RO-SSJ - Exist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Toggle Form Applet TBUI O StdRO-SSJ - Exis"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Toggle Form Applet TBUI UnempRO-SSJ-Exist"];
                            if (appletCCBaseExist) {
                                VFFinalStat = appletCCBaseExist.GetBusComp().GetFieldValue("VFFinalStatus");
                            }

                            if (VFFinalStat == "32N") {
                                //sBaseApplet = appletMap["VHA SSJ Exst Capture Customer Details Toggle Form Applet Person TBUI"];
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                            } else if (VFFinalStat == "11N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp Std-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp RO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                            } else if (VFFinalStat == "21N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI O Std-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI O StdRO-SSJ - Exis"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                            } else if (VFFinalStat == "33N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Unemp-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI UnempRO-SSJ-Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                            } else if (VFFinalStat == "N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI Default-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                            } else if (VFFinalStat == "CSRN") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp CSRSSJ"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                            } else if (VFFinalStat == "RetailN") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp RetSSJ"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                            } else {
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sEditApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI Default-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            }
                        } else if (sView === normalizeText("VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") && segment === "Business") {
                            sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpYRSSJExi"];
                            sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpY SSJ Ex"];
                            //sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi"];
                            if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                $("#" + sBaseApplet.GetFullId()).hide().attr("aria-hidden", "true");
                            }
                            //sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp RetSSJ"];
                            if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                $("#" + sEditApplet.GetFullId()).show().attr("aria-hidden", "false");
                            }
                        }
                    });
                }

                function normalizeText(s) {
                    return String(s || "")
                        .normalize("NFKC") // Unicode normalization
                        .replace(/[\u2010-\u2015]/g, "-") // hyphen, non-breaking hyphen, en/em/figure/horizontal bar
                        .replace(/\u2212/g, "-") // minus sign
                        .replace(/\u00A0/g, " ") // non-breaking space
                        .replace(/\s+/g, " ") // collapse multiple spaces
                        .trim();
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

                    autoNavInProgress = false;
                    autoNavTargetIndex = -1;
                }

                VHASSJNavigationPR.prototype.ShowUI = function() {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.ShowUI.apply(this, arguments);

                    var quoteNum = SiebelApp.S_App.GetProfileAttr("Order Number");

                    addSpinner();
                    $("#SS_TaskUIPane").hide();

                    $(".FormSection span").addClass("siebui-applet-title");
                    currentTask = SiebelApp.S_App.GetActiveView().GetTaskViewTitle();

                    var isExisting = SiebelApp.S_App.GetProfileAttr("ExistingCustomerFlag");
                    var isStart = SiebelApp.S_App.GetProfileAttr("SSJInitialStart");

                    if (isStart == "Y") {
                        $("#ssjLoaderOverlay").css("visibility", "visible");
                        $("#_swecontent").children().not("#ssjLoaderOverlay").css("display", "none");
                        var steps = tasks[currentTask];
                        autoNavInProgress = true;

                        var targetStep = "";

                        var Options = {};
                        var inp = SiebelApp.S_App.NewPropertySet();
                        var out = SiebelApp.S_App.NewPropertySet();
                        inp.SetProperty("QuoteNum", quoteNum);
                        out = VHAAppUtilities.CallBS("VHA SSJ Generic Utility Service", "NavigationRule", inp, Options);
                        targetStep = out.GetProperty("sTargetView");

                        if (targetStep == "" || targetStep == null || targetStep == undefined || targetStep == "undefined") {
                            targetStep = "Customer details";
                        }
                        autoNavTargetIndex = steps.indexOf(targetStep);
                        setTimeout(autoNavigateToProposition, 50);
                    } else {
                        setTimeout(function() {
                            injectNoRecord();
                            addCustomButton(currentTask);
                        }, 500); // Adjust delay if needed

                        addStepper(currentTask);
                        populateHeadings();
                        additionalChanges();
                    }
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