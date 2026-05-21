if (typeof(SiebelAppFacade.VHALFCreditCheckViewPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.VHALFCreditCheckViewPR");
    let CustomerAccountId = "";
    let OrderId = "";
    let LoginId = "";
    let SiebelMessage = "";
    let sAddressType = "";
    let DefaultListOfAddress = [];
    let DynamicListOfAddress = [];
    define("siebel/custom/VHALFCreditCheckViewPR", ["siebel/viewpr", "siebel/custom/VHASSJValidations"],
        function() {
            SiebelAppFacade.VHALFCreditCheckViewPR = (function() {

                function VHALFCreditCheckViewPR(pm) {
                    SiebelAppFacade.VHALFCreditCheckViewPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(VHALFCreditCheckViewPR, SiebelAppFacade.ViewPR);

                function onChangeHandler() {
                    let applets = ["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI - SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpY - SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpYRO-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI DefRO-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Default-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Emp RO-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Emp Std-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI O Std-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI O StdRO-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu RO-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Student-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp CSRSSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp RetSSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp-SSJ", "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI UnempRO-SSJ"];

                    applets.forEach(function(applet) {
                        let sApplet = SiebelApp.S_App.GetActiveView().GetAppletMap()[applet];
                        if (sApplet)
                            sApplet.GetPModel().AttachPMBinding("FieldChange", handleFieldChange, {
                                sequence: true,
                                scope: this
                            });
                    });
                }

                function getControlName(html) {
                    if (typeof html !== 'string') return '';
                    let s = html.trim();
                    s = s.replace(/<\s*img\b[^>]*>/gi, '');
                    s = s.replace(/<[^>]+>/g, '');
                    s = s
                        .replace(/&nbsp;/gi, ' ')
                        .replace(/&amp;/gi, '&')
                        .replace(/&lt;/gi, '<')
                        .replace(/&gt;/gi, '>')
                        .replace(/&quot;/gi, '"')
                        .replace(/&#39;/gi, "'");
                    s = s.replace(/\s+/g, ' ').trim();
                    return s;
                }

                function handleFieldChange(control, value) {
                    let fieldName = control.GetName();
                    let displayName = control.GetDisplayName();

                    var uiName = displayName.split("<IMG")[0];

                    if (uiName == "" || uiName == null)
                        uiName = getControlName(displayName);


                    let fieldValue = value;
                    let ele = $(".FormItemVertical").find("span:contains('" + uiName + "')").parent().find('input');

                    if ($(ele).length == 0)
                        ele = $(".FormItemVertical").find("span:contains('" + uiName + "')").parent().parent().find('input');

                    let areaLabbeldBy = $(ele).attr("aria-labelledby");

                    if (fieldName === "VFFinancialPosition" || fieldName === "VFFinancialStatus") {
                        setTimeout(function() {
                            onChangeHandler();
                        }.bind(this), 500); // Delay to allow toggle to complete

                    }

                    if (fieldName == "VFEmployerContactPhone")
                        creditCheckphValidation(fieldValue, ele, areaLabbeldBy);
                }


                VHALFCreditCheckViewPR.prototype.Init = function() {
                    SiebelAppFacade.VHALFCreditCheckViewPR.superclass.Init.apply(this, arguments);
                    onChangeHandler();
                    DynamicListOfAddress = [];
                }

                VHALFCreditCheckViewPR.prototype.ShowUI = function() {
                    SiebelAppFacade.VHALFCreditCheckViewPR.superclass.ShowUI.apply(this, arguments);
                    /*TULASIY:15Dec25::Created for removal of icons from Base Mode applets*/



                    var ch1, ch2, tNode;
                    var resultSet, sblMsg;
                    var sBS = SiebelApp.S_App.GetService("Workflow Process Manager");
                    var sInp = SiebelApp.S_App.NewPropertySet();
                    var sOut = SiebelApp.S_App.NewPropertySet();
                    sInp.SetProperty("ProcessName", "SSJ Addr Coverage Check");
                    sInp.SetProperty("Asset Id", "3-CMDGW7U");
                    sOut = sBS.InvokeMethod("RunProcess", sInp);
                    resultSet = sOut.GetChildByType("ResultSet");
                    sblMsg = resultSet.GetChildByType("SiebelMessage");



                    let currentView = SiebelApp.S_App.GetActiveView().GetName();
                    let applet = SiebelApp.S_App.GetActiveView().GetAppletMap()["VF Task Session Form Applet OUI – SSJ"];
                    let segment = "";
                    if (applet) {
                        segment = applet.GetBusComp().GetFieldValue("VF Customer Segment");
                    }

                    //if (currentView=="VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer" && segment=="Business"){
                    CustomerAccountId = SiebelApp.S_App.GetProfileAttr("CustomerAccountId");
                    LoginId = SiebelApp.S_App.GetProfileAttr("Login Name");
                    SiebelApp.S_App.SetProfileAttr("ssjOrderId", "");
                    let ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                    let Inputs = SiebelApp.S_App.NewPropertySet();
                    let Outputs = SiebelApp.S_App.NewPropertySet()
                    Inputs.SetProperty("ProcessName", "VHA CID Account Details WF");
                    Inputs.SetProperty("CustomerAccountId", CustomerAccountId);
                    Inputs.SetProperty("Action", "New");
                    Inputs.SetProperty("Launch", "true");
                    Inputs.SetProperty("AgentId", LoginId);
                    Outputs = ser.InvokeMethod("RunProcess", Inputs);
                    let Result = Outputs.GetChildByType("ResultSet");
                    let OutpuXMLDoc = Result.GetProperty("XML Doc");
                    OrderId = Result.GetProperty("OrderId");
                    SiebelApp.S_App.SetProfileAttr("ssjOrderId", OrderId);
                    SiebelMessage = Result.GetChildByType("SiebelMessage");
                    console.log(SiebelMessage);
                    if (OutpuXMLDoc) {
                        let xmlDoc = $.parseXML(OutpuXMLDoc);
                        let $xml = $(xmlDoc);
                        $xml.find("Account").each(function() {
                            $(this).find("ListOfCutAddress").each(function() {
                                $(this).find("CutAddress").each(function() {
                                    let obj = {};
                                    let addrObj = {};
                                    obj.primAddr = $(this).find("VFPrimaryFlag").text();
                                    obj.fullAddress = $(this).find("VHAFullAddressPIC").text();
                                    DynamicListOfAddress.push(obj);
                                    addrObj.address_identifier = $(this).find("DPID").text();
                                    addrObj.latitude = $(this).find("Latitude").text();
                                    addrObj.longitude = $(this).find("Longitude").text();
                                    addrObj.postcode = $(this).find("PostalCode").text();
                                    addrObj.state_territory = $(this).find("State").text();
                                    addrObj.locality_name = $(this).find("City").text();
                                    addrObj.addressStreetType = $(this).find("AddressStreetType").text();
                                    addrObj.unitType = $(this).find("AddressFloorType").text();
                                    addrObj.streetName = $(this).find("StreetAddress").text();
                                    addrObj.sBuildingNumber = $(this).find("StreetAddress2").text();
                                    addrObj.unitNumber = $(this).find("AddressFloor").text();
                                    addrObj.buildingName = $(this).find("AddressBuilding").text();
                                    addrObj.VHAFullAddressPIC = $(this).find("VHAFullAddressPIC").text();
                                    addrObj.VHAFullAddressPIC += ' (Customer Address)';
                                });
                            });
                        });
                    }
                    if (DynamicListOfAddress.length > 1)
                        renderAddress(DynamicListOfAddress);
                    //}	


                    setTimeout(function() {
                        var applet = SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Intended Handset List Applet – TBUI - SSJ'];
                        if (applet) {
                            var pm = applet.GetPModel();
                            var appletId = pm.Get("GetFullId");
                            appletId = "s_" + appletId + "_div";
                            $("#" + appletId).find("button[title='Items in cart List Applet:Edit in cart']").addClass('vha-ssj-EditinCart');
                            $("#" + appletId).find("button[title='Items in cart List Applet:Add NOCC SIMONLY']").addClass('vha-ssj-AddNOCC');

                        }
                    }, 500);


                }
                /*TULASIY:15Dec25::Created for removal of icons from Base Mode applets*/
                // Attach once for all target applets
                function attachIconRemovalForMultipleApplets() {
                    /*const FINAL_STATUS_FIELD = "VFFinalStatus";   // or "VFFinalStatus" (use the actual field name)
                    const FINAL_STATUS_TRIGGER = "32N";*/
                    const FINAL_STATUS_FIELD = "VF Financial Status"; // or "VFFinalStatus" (use the actual field name)
                    const FINAL_STATUS_TRIGGER = "Full Time";

                    const TARGET_APPLETS = [
                        // ⤵️ add all applets where the icons must be removed based on final status
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Default-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Emp Std-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI O Std-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI O StdRO-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Student-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI"
                        // ...add/remove as needed
                    ];

                    const TARGET_APPLETS_RO = [
                        // ⤵️ add all applets where the icons must be removed based on final status
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu RO-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI OStdRO-SSJEx",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI O StdRO-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI UnempRO-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Emp RO-SSJ",
                        "VHA Com Financial Profile Credit Check Toggle Form Applet TBUI DefRO-SSJ"
                        // ...add/remove as needed
                    ];

                    const view = SiebelApp.S_App.GetActiveView();
                    if (!view) return;

                    const appletMap = view.GetAppletMap();

                    TARGET_APPLETS.forEach(function(appletName) {
                        const applet = appletMap[appletName];
                        if (!applet) return;

                        const pm = applet.GetPModel();
                        if (!pm) return;

                        // Helper: read the status safely (BC -> PM fallback)
                        function getFinalStatus() {
                            try {
                                const bc = applet.GetBusComp();
                                if (bc && bc.GetFieldValue) return bc.GetFieldValue(FINAL_STATUS_FIELD) || "";
                            } catch (e) {}
                            try {
                                if (pm && pm.ExecuteMethod) return pm.ExecuteMethod("GetFieldValue", FINAL_STATUS_FIELD) || "";
                            } catch (e) {}
                            return "";
                        }

                        // Helper: remove/hide common icon triggers inside this applet
                        function removeIcons() {
                            /*var activeView = SiebelApp.S_App.GetActiveView();
                            var sView = activeView.GetName();
                            
                            $(".FormItemVerticalExist").find("input").parent().find(".siebui-icon-dropdown")
                            .removeClass("siebui-icon-dropdown applet-form-combo applet-list-combo");

                            $(".FormItemVerticalExist").find("input").parent().find(".siebui-icon-pick")
                            	.removeClass("siebui-icon-pick");
                             
                            $(".FormItemVerticalExist").find("input").parent().find(".siebui-icon-date")
                            	.removeClass("siebui-icon-date");
                            	
                            $(".FormItemVerticalExist").find("input").parent().find(".siebui-icon-detail")
                            	.removeClass("siebui-icon-detail");*/
                            const view = SiebelApp.S_App.GetActiveView();
                            if (!view) return;


                            if (applet) {
                                var pm = applet.GetPModel();
                                var appletId = pm.Get("GetFullId");
                                appletId = "s_" + appletId + "_div";

                            }
                            //if (!appletId.length) return;

                            $("#" + appletId)
                                .find(
                                    ".siebui-icon-dropdown," +
                                    ".siebui-icon-pick," +
                                    ".siebui-icon-date," +
                                    ".siebui-ctrl-combobox .siebui-ctrl-btn," +
                                    ".siebui-ctrl-pick .siebui-ctrl-btn," +
                                    "a.siebui-applet-pick," +
                                    // legacy/base-theme image triggers:
                                    "img[src*='dropdown'], img[src*='pick'], img[src*='date']," +
                                    "img[class*='dropdown'], img[class*='Pick'], img[class*='Date']"
                                )
                                .each(function() {
                                    $(this).off("click").prop("disabled", true).attr("aria-disabled", "true").hide();
                                });

                            // Defensive: prevent container clicks from reopening pick/combo/date popups
                            $("#" + appletId).find(".siebui-ctrl-combobox, .siebui-ctrl-pick, .siebui-ctrl-date")
                                .each(function() {
                                    $(this).off("click");
                                    $(this).find("button, .siebui-icon-dropdown, .siebui-icon-pick, .siebui-icon-date").off("click");
                                });
                        }

                        // Apply when status matches (slight delay to allow DOM settle after toggle)
                        function applyIfTriggered() {
                            const val = String(getFinalStatus()).trim();
                            if (val === FINAL_STATUS_TRIGGER) {
                                setTimeout(removeIcons, 150);
                            }
                        }

                        // Fire when applet becomes visible/loaded
                        pm.AttachPMBinding("ShowUI", function() {
                            applyIfTriggered();
                        }, {
                            sequence: true,
                            scope: this
                        });

                        pm.AttachPMBinding("AppLoaded", function() {
                            applyIfTriggered();
                        }, {
                            sequence: true,
                            scope: this
                        });

                        // React to the field change event in the same applet
                        pm.AttachPMBinding("FieldChange", function(control, value) {
                            try {
                                if (control && control.GetName && control.GetName() === FINAL_STATUS_FIELD) {
                                    if (String(value).trim() === FINAL_STATUS_TRIGGER) {
                                        applyIfTriggered();
                                    }
                                }
                            } catch (e) {}
                        }, {
                            sequence: true,
                            scope: this
                        });

                        // Safety: if already 32N at attach time
                        setTimeout(applyIfTriggered, 200);
                    });
                } /*TULASY Code Ends*/

                function renderAddress(addressList) {
                    if (!jQuery.expr[":"].icontains) {
                        jQuery.expr[":"].icontains = function(elem, i, match) {
                            return (elem.textContent || elem.innerText || "")
                                .toLowerCase()
                                .indexOf((match[3] || "").toLowerCase()) >= 0;
                        };
                    }

                    var $input = $("input[type='text'][aria-labelledby^='CurrentAddress_Label']").first();
                    if (!$input.length) return;
                    var currentLabelId = $input.attr("aria-labelledby");
                    var $label = $("#" + currentLabelId);

                    var $container = $label.closest(".FormItemVerticalExist, .FormItemVertical");

                    var $currAddressDiv = $input.closest(".VHASessionInput");
                    var $tradeInput = $("input[type='text'][aria-labelledby^='Trading_Address_Label']").first();
                    var $tradeLabel = $();
                    var $tradeContainer = $();
                    var $tradeAddressDiv = $();

                    if ($tradeInput.length) {
                        var tradingLabelId = $tradeInput.attr("aria-labelledby");
                        $tradeLabel = $("#" + tradingLabelId);
                        $tradeContainer = $tradeLabel.closest(".FormItemVerticalExist, .FormItemVertical");
                        $tradeAddressDiv = $tradeInput.closest(".VHASessionInput");
                    }

                    // Hide original input blocks
                    $currAddressDiv.hide();
                    if ($tradeInput && $tradeInput.length) {
                        $tradeAddressDiv.hide();
                    }

                    // Create or reuse render containers (Current)
                    var $render = $container.find('.address-render-container');
                    if (!$render.length) {
                        $render = $('<div/>', {
                            class: 'VHASessionInput VHAFloatLeft address-render-container'
                        }).insertAfter($label);
                    } else {
                        $render.empty();
                    }

                    // Create or reuse render containers (Trading)
                    var $tradeRender = $tradeContainer.find('.address-render-container');
                    if ($tradeContainer.length) {
                        if (!$tradeRender.length) {
                            $tradeRender = $('<div/>', {
                                class: 'VHASessionInput VHAFloatLeft address-render-container'
                            }).insertAfter($tradeAddressDiv);
                        } else {
                            $tradeRender.empty();
                        }
                    }

                    // Cleanup any previously created select in current render
                    $(".vha-ssj-cur-addr-pl-val").remove();
                    $render.find("#addressSelect").remove();
                    if ($tradeRender && $tradeRender.length) {
                        $tradeRender.find("#addressSelect").remove();
                    }

                    // Build select template
                    var $selectTemplate = $(`
		<select id="addressSelect" name="addressSelect" aria-labelledby="${$input.attr('aria-labelledby') || 'CurrentAddress_Label_10'}">
		  <option value="" disabled selected>-- Select an address --</option>
		</select>
	  `);

                    addressList.forEach(item => {
                        const isPrimary = item.primAddr === 'Y';
                        $selectTemplate.append(`
		  <option value="${item.fullAddress}" ${isPrimary ? 'selected' : ''}>${item.fullAddress}</option>
		`);
                    });

                    var $selectCurrent = $selectTemplate;
                    $render.html($selectCurrent);
                    $selectCurrent.on('change', function() {
                        $input.val(this.value);
                    });
                    var currentSelected = $selectCurrent.find('option:selected').val();
                    if (currentSelected) {
                        $input.val(currentSelected);
                    }

                    // Trading Address dropdown
                    if ($tradeInput && $tradeRender && $tradeRender.length) {
                        var $selectTrading = $selectTemplate.clone(); // single clone
                        $selectTrading.attr('aria-labelledby', $tradeInput.attr('aria-labelledby') || 'Trading_Address_Label_9');
                        $tradeRender.html($selectTrading);
                        $selectTrading.on('change', function() {
                            $tradeInput.val(this.value);
                        });
                        var tradingSelected = $selectTrading.find('option:selected').val();
                        if (tradingSelected) {
                            $tradeInput.val(tradingSelected);
                        }
                    }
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



                VHALFCreditCheckViewPR.prototype.BindData = function(bRefresh) {
                    SiebelAppFacade.VHALFCreditCheckViewPR.superclass.BindData.apply(this, arguments);

                }

                VHALFCreditCheckViewPR.prototype.BindEvents = function() {
                    SiebelAppFacade.VHALFCreditCheckViewPR.superclass.BindEvents.apply(this, arguments);
                    var sEditApplet = "";
                    var sBaseApplet = "";
                    var activeView = SiebelApp.S_App.GetActiveView();
                    var appletMap = activeView.GetAppletMap();
                    var sView = normalizeText(activeView.GetName());

                    var VFFinalStat = "";
                    let currentView = SiebelApp.S_App.GetActiveView().GetName();
                    let applet = SiebelApp.S_App.GetActiveView().GetAppletMap()["VF Task Session Form Applet OUI – SSJ"];
                    let segment = "";
                    if (applet) {
                        segment = applet.GetBusComp().GetFieldValue("VF Customer Segment");
                    }
                    $('.siebui-ctrl-btn.siebui-icon-discardrecord').on("click", function() {
                        if (sView === normalizeText("VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") && segment === "Consumer") {
                            var appletCCEditExist = activeView.GetAppletMap()["VHA Com Financial Profile Credit  Toggle Form Applet TBUI Default-SSJ-Exist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp RetSSJ"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp CSRSSJ"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Toggle Form Applet TBUI Unemp-SSJ-Exist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Toggle Form Applet TBUI O Std-SSJ-Exist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp Std-SSJ-Exist"];
                            if (appletCCEditExist) {
                                VFFinalStat = appletCCEditExist.GetBusComp().GetFieldValue("VFFinalStatus");
                            }


                            if (VFFinalStat == "32N") {
                                //sBaseApplet = appletMap["VHA SSJ Exst Capture Customer Details Toggle Form Applet Person TBUI"];
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "11N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp Std-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp RO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "21N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI O Std-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI O StdRO-SSJ - Exis"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "33N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Unemp-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI UnempRO-SSJ-Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI Default-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "CSRN") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp CSRSSJ"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "RetailN") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp RetSSJ"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else {
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                                sEditApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI Default-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                            }
                        }
                        if (sView === normalizeText("VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") && segment === "Business") {

                            sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpYRSSJExi"];
                            sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpY SSJ Ex"];
                            //sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi"];
                            if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                            }
                            //sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp RetSSJ"];
                            if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                            }
                        }
                    });
                    $('.siebui-ctrl-btn.siebui-icon-saverecord').on("click", function() {
                        if (sView === normalizeText("VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") && segment === "Consumer") {

                            var appletCCEditExist = activeView.GetAppletMap()["VHA Com Financial Profile Credit  Toggle Form Applet TBUI Default-SSJ-Exist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp RetSSJ"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp CSRSSJ"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Toggle Form Applet TBUI Unemp-SSJ-Exist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Toggle Form Applet TBUI O Std-SSJ-Exist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"] ||
                                activeView.GetAppletMap()["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp Std-SSJ-Exist"];
                            if (appletCCEditExist) {
                                VFFinalStat = appletCCEditExist.GetBusComp().GetFieldValue("VFFinalStatus");
                            }


                            if (VFFinalStat == "32N") {
                                //sBaseApplet = appletMap["VHA SSJ Exst Capture Customer Details Toggle Form Applet Person TBUI"];
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Stu-SSJExist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "11N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp Std-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Emp RO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "21N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI O Std-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI O StdRO-SSJ - Exis"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "33N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI Unemp-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit Toggle Form Applet TBUI UnempRO-SSJ-Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "N") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI Default-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "CSRN") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp CSRSSJ"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else if (VFFinalStat == "RetailN") {
                                sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp RetSSJ"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                            } else {
                                sBaseApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI DefRO-SSJ - Exist"];
                                if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                    $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                                }
                                sEditApplet = appletMap["VHA Com Financial Profile Credit  Toggle Form Applet TBUI Default-SSJ-Exist"];
                                if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                    $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                                }
                            }
                        }
                        if (sView === normalizeText("VF Connection Wizard View - Credit Check – TBUI - SSJ Exist Customer") && segment === "Business") {

                            sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpYRSSJExi"];
                            sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI CorpY SSJ Ex"];
                            //sBaseApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI StuRO-SSJExi"];
                            if (sBaseApplet && typeof sBaseApplet.GetFullId === "function") {
                                $("#" + sBaseApplet.GetFullId()).show().attr("aria-hidden", "false");
                            }
                            //sEditApplet = appletMap["VHA Com Financial Profile Credit Check Toggle Form Applet TBUI Unemp RetSSJ"];
                            if (sEditApplet && typeof sEditApplet.GetFullId === "function") {
                                $("#" + sEditApplet.GetFullId()).hide().attr("aria-hidden", "true");
                            }
                        }
                    });

                    document.addEventListener('click', (e) => {
                        // Find the nearest matching button
                        const btn = e.target.closest('button[data-display="Submit Credit Check"]');
                        if (!btn) return; // ignore other clicks

                        attachIconRemovalForMultipleApplets();
                    });
                }

                VHALFCreditCheckViewPR.prototype.EndLife = function() {

                    SiebelAppFacade.VHALFCreditCheckViewPR.superclass.EndLife.apply(this, arguments);


                }

                return VHALFCreditCheckViewPR;
            }());
            return "SiebelAppFacade.VHALFCreditCheckViewPR";
        })
}