if (typeof(SiebelAppFacade.VHAAssetDashboardPR) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.VHAAssetDashboardPR");
    define("siebel/custom/VHAAssetDashboardPR", ["siebel/phyrenderer", "order!siebel/custom/VHAAppUtilities"], function () {
        SiebelAppFacade.VHAAssetDashboardPR = (function () {
            var activeFlag = 0;
            var pm,
            fullId,
            controls,
            appletId,
            assetId = "";
            function VHAAssetDashboardPR(pm) {
                SiebelAppFacade.VHAAssetDashboardPR.superclass.constructor.apply(this, arguments)
            }
            SiebelJS.Extend(VHAAssetDashboardPR, SiebelAppFacade.PhysicalRenderer);
            VHAAssetDashboardPR.prototype.Init = function () {
                SiebelAppFacade.VHAAssetDashboardPR.superclass.Init.apply(this, arguments);
                this.AttachPMBinding("ShowSelection", ExecuteShowSelection);
				//Soumalya:Added code for modify Circuit Id popup
                pm = this.GetPM();
                fullId = pm.Get("GetFullId");
                controls = pm.Get("GetControls");
                pm.AddMethod("InvokeMethod", PreInvokeMethod, {
                    sequence: true,
                    scope: pm,
                });
            };
			//Soumalya:Added code for modify Circuit Id popup
            function circuitIdPopUp(pmObj, popupTitle, source) {
                var html = "",
                btnCntnr = "",bodyCntnr="";
                if ($("body").find("#vha-dialog-circuitId").length == 0) {
                    $("body").append('<div id="vha-dialog-circuitId" style="display: none;"></div>');
                } else {
                    $("#vha-dialog-circuitId").html("");
                    $("body").find(".vha-dialog-circuitIdPopup").remove(".vha-dialog-circuitIdPopup");
                }
				bodyCntnr = '<div class="form-group"><div class="d-flex bg-grey p-19px" id="vha-new-circuit-id-label"><label style="margin-top:2px;font-weight: bold;font-size:20px;">New Circuit Id:	</label><div><input type="text" tabindex="2" id="vha-new-circuit-Id-val" style="border-radius:8px; margin-left:5px;width:200px; height:30px;"/></div></div></div>';
                btnCntnr = '<div id="btncircuitIdDetailContainer" class="btncircuitIdDetailContainerCls" style="display: flex;justify-content: SPACE-BETWEEN;"><div id="cancelcircuitIdButtonDiv" class="cancelcircuitIdButtonDivCls"><input type="button" id="cancelcircuitIdButton" class = "cancelcircuitIdButtonCls" value="Cancel"></div><div id="processcircuitIdButtonDiv" class="processcircuitIdButtonDivCls"><input type="button" id="processcircuitIdButton" class = "processcircuitIdButtonCls" value="Proceed" style="border-radius: 4px;padding-top: 8px;padding-right: 12px;padding-bottom: 8px;padding-left: 12px;color: white;background: var(--btn-primary-color-container-enabled, rgba(230, 0, 0, 1));border: none;width: 80px;"></div></div>';
                html = '<div id="circuitIdSummaryCntnr" class="circuitIdSummaryCntnrCls">'+ bodyCntnr + btnCntnr + "</div>";
                $("#vha-dialog-circuitId").html(html);
                var dialogWidth = "600";
                var dialogHeight = "220";
                $("#vha-dialog-circuitId").dialog({
                    title: popupTitle,
                    width: dialogWidth,
                    height: dialogHeight,
                    modal: true,
                    resizable: false,
                    autoOpen: true,
                    closeOnEscape: false,
                    draggable: true,
                    open: function (event, ui) {
                        $(".ui-dialog-titlebar-close", ui.dialog || ui).hide();
                    },
                });
                $(".cancelcircuitIdButtonDivCls").unbind().click(function () {
					console.log("Cancel button was clicked; Business logic to be implemented");
                    $("#vha-dialog-circuitId").dialog("close");
                });
				$(".processcircuitIdButtonDivCls").unbind().click(function () {
                    console.log("Proceed button was clicked; Business logic to be implemented");
					var pAssetId = SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("Asset Mgmt - Asset - Header").GetFieldValue("Id");
					var pNewCircuitId = $('#vha-new-circuit-Id-val').val();
					var sExp = VHAAppUtilities.GetPickListValues("", "[List Of Values.Type]='VHA_RELEASE_SWITCH' AND [List Of Values.Value]= 'MODIFY_CIRCUIT_REGEX' AND [List Of Values.Active]='Y'", {"All": "true"})[0].Name;
					var sRegEx = new RegExp(sExp); 
					var sValPassed = sRegEx.test(pNewCircuitId);
					if(!sValPassed)
					{
						alert("Please enter valid circuit ID");
					}
					else
					{
						var pOldCircuitId = getOldCircuitId(pAssetId);
						if(pNewCircuitId == pOldCircuitId)
							alert("There is no change in the Circuit Id, hence no action performed");
						else
							createModifyOrder(pAssetId,pNewCircuitId);
						$("#vha-dialog-circuitId").dialog("close");
					}
                });
            }
			function getOldCircuitId(AssetId)
			{
				var sInputs = SiebelApp.S_App.NewPropertySet();
				sInputs.SetProperty("BusObjectName","VF Asset" );
				sInputs.SetProperty("BusCompName", "Asset Mgmt - Asset - Header Simple");
				sInputs.SetProperty("FieldName", "Serial Number");
				sInputs.SetProperty("SearchExp", "[Parent Asset Id]='"+AssetId+"' AND [Product Name]='Vision Service Specification' AND [Status]='Active'");
				var sOutputs = VHAAppUtilities.CallBS("VHA Generic Utilities BS","QueryBusComp",sInputs);
				var sOldCircuitId = sOutputs.propArray['Serial Number'];
				return sOldCircuitId;
			}
			function createModifyOrder(AssetId,sNewCircuitId) {			
				var BS2 = SiebelApp.S_App.GetService("VF BS Process Manager");
				var psInputs = SiebelApp.S_App.NewPropertySet();
				psInputs.SetProperty("New Circuit Id",sNewCircuitId);
				psInputs.SetProperty("Asset Id", AssetId);
				psInputs.SetProperty("BypassProductConfigurator", "TRUE");
				psInputs.SetProperty("Order Sub Type", "Modify");
				psInputs.SetProperty("Order Sub Function", "Circuit Id Modification");
				psInputs.SetProperty("Service Name", "VF OM Invoke Order Workflows");
				psInputs.SetProperty("Method Name", "CreateOnlineModifyOrder");
				var Output = BS2.InvokeMethod("Run Process", psInputs);
				if($('#VHAOpenModalAlert').length>0)
				{
					$('#VHAOpenModalAlert').remove();
					var sError = Output.GetChildByType("Errors").GetChildByType("Level0").propArray['ErrMsg'];
					var iStart = sError.indexOf("VFErrorCode#");
					var iEnd = sError.indexOf("(SBL-EXL");
					if (iStart >= 0 && iEnd >0)
						sError = sError.substring(iStart,iEnd);
					console.log(sError);
					
					alert(sError);
				}
			}
			//Soumalya:Added code for modify Circuit Id popup
            function PreInvokeMethod(methodName, psIn, lp, returnStructure) {
                if (methodName == "ModifyCircuitId") {
                    var sAssetId = SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("Asset Mgmt - Asset - Header").GetFieldValue("Id");
					var psInputs = SiebelApp.S_App.NewPropertySet();
					psInputs.SetProperty("BusObjectName","VF Asset" );
					psInputs.SetProperty("BusCompName", "Asset Mgmt - Asset - Header Simple");
					psInputs.SetProperty("FieldName", "Access Technology;Serial Number;Billing Account Id");
					psInputs.SetProperty("SearchExp", "[Id]='"+sAssetId+"'");
					var Outputs = VHAAppUtilities.CallBS("VHA Generic Utilities BS","QueryBusComp",psInputs);
					var sAccessTech =  Outputs.propArray['Access Technology'];
					var sCustRef =  Outputs.propArray['Serial Number'];
					var sBillAccntId =  Outputs.propArray['Billing Account Id'];
					var sCallCheck = VHAAppUtilities.GetPickListValues("", "[List Of Values.Type]='VHA_VISION_CIRCUITID_TECH' AND [List Of Values.Name]= '"+sAccessTech+"' AND [List Of Values.Active]='Y'", {"All": "true"})[0].Value;
					if(sCallCheck == "Manual")
					{
						circuitIdPopUp(pm, "Please enter new Circuit Id", "VHAAssetDashboardPR");
					}
					else if(sCallCheck == "API")
					{
						psInputs.Reset();
						psInputs.SetProperty("AccessTechnology",sAccessTech);
						psInputs.SetProperty("CustomerReference",sCustRef);
						psInputs.SetProperty("BillingAccntId",sBillAccntId);
						psInputs.SetProperty("Transaction Name","VFVisionRetrieveOrder");
						Outputs = VHAAppUtilities.CallWorkflow("VHA Vision Circuit Id API WF",psInputs);
						var sNewCircuitId = Outputs.propArray['New Circuit Id'];
						psInputs.Reset();
						if(sNewCircuitId == "" || sNewCircuitId == null)
							alert("New Circuit Id is null. Please contact system administrator.");
						var sOldCircuitId = getOldCircuitId(sAssetId);
						if(sNewCircuitId == sOldCircuitId)
							alert("There is no change in the Circuit Id, hence no action performed");
						else
						{
							if(confirm("New Circuit Id "+sNewCircuitId+" has been retrieved from Vision which will get updated in this service via Modify Order. Please select OK to proceed or Cancel to discontinue."))
								createModifyOrder(sAssetId,sNewCircuitId);
						}
					}
                    returnStructure["CancelOperation"] = true;
                    SiebelApp.S_App.uiStatus.Free();
                }
            }
            function ExecuteShowSelection() {
                var pm = this.GetPM();
                var recordSet = pm.Get("GetRecordSet");
                var recLen = recordSet.length;
                var controls = pm.Get("GetControls");
                var AppletFullId = pm.Get("GetFullId");
                recordSet = recordSet[0];
                if (recLen) {
                    var IAStatus = recordSet["Status"];
                    var paymentType = recordSet["Payment Method"];
                    var MSISDN2 = recordSet["MSISDN2"];
                    setTimeout(function () {
                        var res = $('[aria-label="Asset:Generate OTP"]');
                        if ($('[aria-label="Asset:Generate OTP"]').siblings().length != 1) {
                            $('[aria-label="Asset:Generate OTP"]').parent().parent().parent().hide();
                            $('[aria-label="OTP"]').parent().append(res);
                            $('[aria-label="Asset:Generate OTP"]').attr("style", "width: 84px;");
                            $('[aria-label="Asset:Generate OTP"]>span').attr("style", "margin-left: -3px;")
                        }
                        var res = $('[aria-label="Asset:Reset"]');
                        if ($('[aria-label="Asset:Reset"]').siblings().length != 1) {
                            $('[aria-label="Asset:Reset"]').parent().parent().parent().hide();
                            $('[aria-label="Failed SIM Swaps"]').parent().append(res);
                            $('[aria-label="Asset:Reset"]>span').addClass("VFDisplayNone");
                            $('[aria-label="Asset:Reset"]').addClass("siebui-icon-in-progress")
                        }
                        var flag = "not";
                        //var titleValue = $('[aria-labelledby="Applet_Title_Label"]').val();
                        var titleValue = $('[name=' + pm.Get("GetControls")["Applet Title"].GetInputName() + ']').val(); //SURESHA Upgrade 22.7
                        if (titleValue != "") {
                            //$('[aria-labelledby="Applet_Title_Label"]').removeClass("siebui-ctrl-input"); //SURESHA Upgrade 22.7
                            $('[name=' + pm.Get("GetControls")["Applet Title"].GetInputName() + ']').removeClass("siebui-ctrl-input");
                            //$('[aria-labelledby="Applet_Title_Label"]').attr("style", "width: 300px; border: 0px; font-size: 23px;font-weight: 300!important;font-family: 'Roboto';");//SURESHA Upgrade 22.7
                            $('[name=' + pm.Get("GetControls")["Applet Title"].GetInputName() + ']').attr("style", "width: 300px; border: 0px; font-size: 23px;font-weight: 300!important;font-family: 'Roboto';");
                            var ret = titleValue.split(" ");
                            var str1 = "";
                            var str2 = "";
                            if (ret.length == 2) {
                                str1 = ret[0];
                                str2 = ret[1]
                            } else {
                                str1 = titleValue.substr(0, titleValue.indexOf(" "));
                                str2 = titleValue.substr(titleValue.indexOf(" ") + 1)
                            }
                            if (str2 == "(Active)") {
                                $("#Asset_Title").html('<div id="applet-title-msisdn">' + str1 + '</div> <div id="applet-title-status" class="activeAssetTitle">' + str2.substr(1, str2.length - 2) + "</div>");
                                activeFlag = 0;
                                flag = "done"
                            } else {
                                $("#Asset_Title").html('<div id="applet-title-msisdn">' + str1 + '</div> <div id="applet-title-status" class="InactiveAssetTitle">' + str2.substr(1, str2.length - 2) + "</div>")
                            }
                        } else {
                            //$('[aria-labelledby="Applet_Title_Label"]').hide()  //SURESHA Upgrade 22.7
                            $('[name=' + pm.Get("GetControls")["Applet Title"].GetInputName() + ']').hide()
                        }
                        //$('[aria-labelledby="VHA_NBA_Offers_Text_Label"]').attr("style", "font-weight: bold;font-size: 20px;color: #E60000;width: 300px;") //SURESHA Upgrade 22.7
                        $('[name=' + pm.Get("GetControls")["VHA NBA Offers Text"].GetInputName() + ']').attr("style", "font-weight: bold;font-size: 20px;color: #E60000;width: 300px;")
                    }, 100);
                    IAStatus === "Active" ? $(".VHAAssetStatus").addClass("VHAAssetStatusActive") : $(".VHAAssetStatus").addClass("VHAAssetStatusInactive");
                    if (IAStatus === "Active") {
                        activeFlag = 1
                    }
                    $("#Status_Label").parent().addClass("VFDisplayNone");
                    $("input[name=" + controls["Status"].GetInputName() + "]").parent().addClass("VFDisplayNone");
                    var data = {
                        ParentRef: recordSet["Id"],
                        Type: "MSISDN"
                    };
                    VHASmartAgentPopup.AppendCreateActivityButton("#" + AppletFullId + " .AppletButtons.siebui-applet-buttons", data);
                    if (SiebelApp.S_App.GetActiveView().GetApplet("VF Asset Form Applet").GetMode() != "Edit") {
                        return
                    }
                    $("#" + controls["PosttoPre Connect TBUI"].GetInputName() + "_Ctrl").removeClass("VFDisplayNone");
                    $("#" + controls["Upgrade TBUI"].GetInputName() + "_Ctrl").removeClass("VFDisplayNone");
                    $("#NBN_Product_Instance_Id_Label").parent().removeClass("VFDisplayNone");
                    $("input[name=" + controls["NBN Outage"].GetInputName() + "]").parent().removeClass("VFDisplayNone");
                    $("#NBN_Outage_Label").parent().removeClass("VFDisplayNone");
                    $("input[name=" + controls["NBN Product Instance Id"].GetInputName() + "]").parent().removeClass("VFDisplayNone");
                    $("#" + controls["New APP"].GetInputName() + "_Ctrl").removeClass("VFDisplayNone");
                    $("#" + controls["DisplayEEF"].GetInputName() + "_Ctrl").removeClass("VFDisplayNone");
                    if (paymentType === "Postpay") {
                        $("#" + controls["PreToPost Connect TBUI"].GetInputName() + "_Ctrl").addClass("VFDisplayNone");
                        if (MSISDN2.indexOf("6112") === 0) {
                            $("#" + controls["PosttoPre Connect TBUI"].GetInputName() + "_Ctrl").addClass("VFDisplayNone");
                            $("#" + controls["Upgrade TBUI"].GetInputName() + "_Ctrl").addClass("VFDisplayNone");
                            $("#NBN_Product_Instance_Id_Label").parent().removeClass("VFDisplayNone");
                            $("input[name=" + controls["NBN Product Instance Id"].GetInputName() + "]").parent().removeClass("VFDisplayNone");
                            $("#NBN_Outage_Label").parent().removeClass("VFDisplayNone");
                            $("input[name=" + controls["NBN Outage"].GetInputName() + "]").parent().removeClass("VFDisplayNone")
                        } else {
                            $("#NBN_Product_Instance_Id_Label").parent().addClass("VFDisplayNone");
                            $("input[name=" + controls["NBN Outage"].GetInputName() + "]").parent().addClass("VFDisplayNone");
                            $("#NBN_Outage_Label").parent().addClass("VFDisplayNone");
                            $("input[name=" + controls["NBN Product Instance Id"].GetInputName() + "]").parent().addClass("VFDisplayNone")
                        }
                    } else {
                        if (paymentType === "Prepay") {
                            $("#" + controls["PosttoPre Connect TBUI"].GetInputName() + "_Ctrl").addClass("VFDisplayNone");
                            $("#" + controls["Upgrade TBUI"].GetInputName() + "_Ctrl").addClass("VFDisplayNone");
                            $("#" + controls["New APP"].GetInputName() + "_Ctrl").addClass("VFDisplayNone");
                            $("#" + controls["DisplayEEF"].GetInputName() + "_Ctrl").addClass("VFDisplayNone");
                            $("#NBN_Product_Instance_Id_Label").parent().removeClass("VFDisplayNone");
                            $("input[name=" + controls["NBN Outage"].GetInputName() + "]").parent().addClass("VFDisplayNone");
                            $("#NBN_Outage_Label").parent().addClass("VFDisplayNone");
                            $("input[name=" + controls["NBN Product Instance Id"].GetInputName() + "]").parent().removeClass("VFDisplayNone")
                        }
                    }
                }
            }
            VHAAssetDashboardPR.prototype.ShowUI = function () {
                var pm1 = this.GetPM(); //SURESHA Upgrade 22.7
                SiebelAppFacade.VHAAssetDashboardPR.superclass.ShowUI.apply(this, arguments);
                $('[title="Asset Form Applet"]').addClass("VHACustomAssetFormApplet");
                setTimeout(function () {
                    //$('[aria-labelledby="VHA_NBA_Offers_Text_Label"]').addClass("VFDisplayNone").parent().parent().prev().hide(); //SURESHA Upgrade 22.7
                    $('[name=' + pm1.Get("GetControls")["VHA NBA Offers Text"].GetInputName() + ']').addClass("VFDisplayNone").parent().parent().prev().hide();
                    //$('[aria-labelledby="Applet_Title_Label"]').addClass("VFDisplayNone").parent().append('<div id="Asset_Title"></div>'); //SURESHA Upgrade 22.7
                    $('[name=' + pm1.Get("GetControls")["Applet Title"].GetInputName() + ']').addClass("VFDisplayNone").parent().append('<div id="Asset_Title"></div>');
                    //$('[aria-labelledby="VHA_NBA_Offers_Text_Label"]').attr("style", "font-weight: bold;font-size: 20px;color: #E60000;width: 300px;") //SURESHA Upgrade 22.7
                    $('[name=' + pm1.Get("GetControls")["VHA NBA Offers Text"].GetInputName() + ']').attr("style", "font-weight: bold;font-size: 20px;color: #E60000;width: 300px;")
                }, 100);
                var sAppltName = this.GetPM().Get("GetName");
                var sAppltId = "s_" + this.GetPM().Get("GetFullId") + "_div";
                VHAAppUtilities.ShowToolTip(sAppltName, sAppltId);
                $("#Customer_Profile_Label").parent().removeClass().addClass("CustomerProfileLabel")
            };
            VHAAssetDashboardPR.prototype.BindData = function (bRefresh) {
                SiebelAppFacade.VHAAssetDashboardPR.superclass.BindData.apply(this, arguments)
            };
            VHAAssetDashboardPR.prototype.BindEvents = function () {
                SiebelAppFacade.VHAAssetDashboardPR.superclass.BindEvents.apply(this, arguments)
				
				$('button[aria-label="Asset Form Applet:Troubleshoot"]').on('click',function(){
					
					var troubleshootURL = VHAAppUtilities.GetPickListValues("", "[List Of Values.Type]='NDT_LAUNCH_URL' AND [List Of Values.Active]='Y'", {"All": "true"})[0].Description;
				
					troubleshootURL = troubleshootURL+'?msisdn='+$('#applet-title-msisdn').text();
					window.open(troubleshootURL);
					
					
				});
				
				
				
            };
            VHAAssetDashboardPR.prototype.EndLife = function () {
                SiebelAppFacade.VHAAssetDashboardPR.superclass.EndLife.apply(this, arguments)
            };
            return VHAAssetDashboardPR
        }
            ());
        return "SiebelAppFacade.VHAAssetDashboardPR"
    })
};