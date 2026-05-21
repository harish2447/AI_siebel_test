if (typeof(SiebelAppFacade.VHASSJBillingAccountPR) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.VHASSJBillingAccountPR");
    define("siebel/custom/VHASSJBillingAccountPR", ["siebel/jqgridrenderer"], function () {
        SiebelAppFacade.VHASSJBillingAccountPR = (function () {
            function VHASSJBillingAccountPR(pm) {
                SiebelAppFacade.VHASSJBillingAccountPR.superclass.constructor.apply(this, arguments);
            }
            SiebelJS.Extend(VHASSJBillingAccountPR, SiebelAppFacade.JQGridRenderer);
            var pm,
            fullId,
            controls,
            qryBAcntrl,
            vVHANewOrg;
            VHASSJBillingAccountPR.prototype.Init = function () {
                SiebelAppFacade.VHASSJBillingAccountPR.superclass.Init.apply(this, arguments);
                SiebelApp.S_App.SetProfileAttr("msisdn", ""); // added by vinay kumar
                SiebelApp.S_App.SetProfileAttr("JourneyType", "");
                pm = this.GetPM();
                fullId = pm.Get("GetFullId");
                controls = pm.Get("GetControls");
            }
            VHASSJBillingAccountPR.prototype.ShowUI = function () {
                SiebelAppFacade.VHASSJBillingAccountPR.superclass.ShowUI.apply(this, arguments);
                $("button[name='" + controls["Query BA"].GetInputName() + "']").addClass("SSJQryBaAstBtn VFDisplayNone");
				vVHANewOrg = SiebelApp.S_App.GetProfileAttr("VHANewOrg");
                setTimeout(function () {
                    // $('div[aria-label="Billing account in Customer Account"]').find('.siebui-row-counter');
                    //$('div[aria-label="Billing account in Customer Account"]').find('.siebui-row-counter').append('<span class="activeAssetText" style="display:none"> active asset </span>');

                    //$('div[aria-label="Billing account in Customer Account"]').find('.ui-pg-table tbody tr')[1].prepend($('div[aria-label="Billing Account in Customer Account"]').find('.siebui-row-counter').text());
                    //$('div[aria-label="Billing account in Customer Account"]').find('.ui-pg-table').prepend($('div[aria-label="Billing Account in Customer Account"]').find('.siebui-row-counter').text());
                    //$('div[aria-label="Billing account in Customer Account"]').find('.ui-pg-table tbody').addClass("billRowCoun");
                    //$('div[aria-label="Billing account in Customer Account"]').find('.siebui-row-counter').css('display','none');

                    let totalRecordNum = SiebelApp.S_App.GetActiveView().GetActiveApplet('VHA SSJ Asset Billing Applet').GetBusComp().GetNumRows();
                    //let totalRecordNum =  SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Asset Billing Applet'].GetBusComp().GetNumRows();
                    let siebCounter = $('div[aria-label="Billing account in Customer Account"]').find('.siebui-row-counter').text();
                    let delimOne = " - ";
                    let delimTwo = " of ";
                    let indDelimOne = siebCounter.indexOf(delimOne);
                    let indDelimTwo = siebCounter.indexOf(delimTwo);
                    let recCount = siebCounter.substring(0, indDelimOne);
                    let recTotal = siebCounter.substring(indDelimOne + delimOne.length);
                    let indThree = recTotal.indexOf(delimTwo);
                    let recTotal2 = recTotal.substring(0, indThree);
                    let recCounter = `<td><span id="rec-sel-cnt">` + recCount + `</span><span> - </span><span id="rec-cnt-table">` + recTotal2 + `</span><span> of </span><span>` + totalRecordNum + `</span><span> active asset</span></td>`;
                    $('div[aria-label="Billing account in Customer Account"] .ui-pg-table table tr').prepend(recCounter);

                }, 1000);

                if (vVHANewOrg == "TPG" || vVHANewOrg == "iiNet") {
                    $("#s_2_1_5_0_Ctrl").prop("disabled", true); // added for DFA defect - 6206 to disable upgrade button
                }

                var custAccId = SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("Account").GetFieldValue("Row Id");
                var billAcc = SiebelApp.S_App.GetService("VF BS Process Manager");
                var billInput = SiebelApp.S_App.NewPropertySet();
                var billout = SiebelApp.S_App.NewPropertySet();
                billInput.SetProperty("Service Name", "VHA Get Billing Accounts BS");
                billInput.SetProperty("AccountId", custAccId);
                billInput.SetProperty("Method Name", "SSJGetBillingAccountsDet");
                billout = billAcc.InvokeMethod("Run Process", billInput);
                var billingAccOut = billout.childArray[0].childArray[0].childArray;
                //console.log(billingAccOut);
                if (billingAccOut != undefined) {
                    let billingAccountDiv = $('div[aria-label="Billing account in Customer Account"] form');
                    let label = $('<label class="ssjLabel" for="billAccSelect">').text('Select billing account').css({
                        'margin-right': '10px'
                    });
                    let billDropdown = $('<select id="billAccSelect" class="ssjDropdownedit">');
                    $('button[data-display="Query BA"]').hide();
                    $('.siebui-popup-togglebar').hide();
                    if (billingAccOut.length > 0) {
                        billingAccOut.forEach(function (account, index) {
                            let accountId = account.propArray.BillAccId;
                            let billAccNums = account.propArray.BillAccNum;
                            let billAccStatus = account.propArray.Status;
                            billDropdown.append($('<option>').val(billAccNums).text(billAccNums).attr('bill-status', billAccStatus));
                        });
                        let defaultBillling = $(".selected-billing-info").val();
                        var billingAccNo = billingAccOut[0].propArray.BillAccNum;
                        var status = billingAccOut[0].propArray.Status;
                        var statusClass = (status == "Open" || status == "Active") ? "CSGreen" : "CSRed";
                        $('div[aria-label="Billing account in Customer Account"] .siebui-applet-title').after('<div class="selected-billing-info" id ="selected-billing-Id">${billingAccNo}</div>');
                        $('#selected-billing-Id').after(`<div class="selected-billing-status-static" style="background-color:#F0F2F5; border-radius: 4px;"><span class="vha-sc-coverageStatus ${statusClass}"></span><span>${status}</span></div>`);
                    }
                    billingAccountDiv.prepend(label, billDropdown);
                    $('.selected-billing-info').html($("#billAccSelect").val());
                    $('.selected-billing-status').html($("#billAccSelect").find('option:selected').attr('bill-status'));
                    billDropdown.on('change', function () {
                        let selectedValue = $(this).val();
                        let selectedStatus = $(this).find('option:selected').attr('bill-status');
                        let appletTitleDiv = $('div[aria-label="Billing account in Customer Account"] .siebui-applet-title');
                        appletTitleDiv.nextAll('.selected-billing-info, .selected-billing-status, .selected-billing-status-static').remove();
                        $('.vha-sc-coverageStatus').remove();
                        appletTitleDiv.after(`<div class="selected-billing-info"> ${selectedValue} </div>`);
                        const statusClass = (selectedStatus == "Open" || selectedStatus == "Active") ? "CSGreen" : "CSRed";
                        // sowmya radius
                        $('.selected-billing-info').after(`<div class="selected-billing-status"><div class="selected-billing-status" style="background-color:#F0F2F5; border-radius: 5px;"><span class="vha-sc-coverageStatus ${statusClass}"></span><span> ${selectedStatus} </span></div></div>`);
                        SiebelApp.S_App.SetProfileAttr("SSJBillAccNum", selectedValue);
                        $('button[data-display="Query BA"]').click();
                        $('.siebui-popup-togglebar').hide();
                    });
                    setTimeout(function () {
                        var bsRespCheck1 = SiebelApp.S_App.GetService("VF BS Process Manager");
                        var psInputs1 = SiebelApp.S_App.NewPropertySet();
                        var psOutputs1 = SiebelApp.S_App.NewPropertySet();
                        psInputs1.SetProperty("Service Name", "SIS OM PMT Service");
                        psInputs1.SetProperty("Method Name", "Set Profile Attribute");
                        psInputs1.SetProperty("Profile Attribute Name", "SSJBillAccNum");
                        psInputs1.SetProperty("Profile Attribute Value", billingAccNo);
                        psOutputs1 = bsRespCheck1.InvokeMethod("Run Process", psInputs1);
                        $("button[name='" + controls["Query BA"].GetInputName() + "']").click();
                    }, 500);
                    $('#s_' + SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Asset Billing Applet'].GetFullId() + '_div').addClass('vha-billing-change');
                }
            }
            VHASSJBillingAccountPR.prototype.BindData = function (bRefresh) {
                SiebelAppFacade.VHASSJBillingAccountPR.superclass.BindData.apply(this, arguments);
                $("button[name='" + controls["Query BA"].GetInputName() + "']").addClass("SSJQryBaAstBtn VFDisplayNone");
            }
            VHASSJBillingAccountPR.prototype.BindEvents = function () {
                SiebelAppFacade.VHASSJBillingAccountPR.superclass.BindEvents.apply(this, arguments);
                $('button[title="Billing account List Applet:Upgrade"]').on('click', function () {
                    SiebelApp.S_App.SetProfileAttr("JourneyType", "Upgrade");
                    let msisdn = SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Asset Billing Applet'].GetBusComp().GetFieldValue("Asset Num");
                    SiebelApp.S_App.SetProfileAttr("msisdn", msisdn);
                });
                $('button[title="Billing account List Applet:Rate Plan Change"]').on('click', function () {
                    SiebelApp.S_App.SetProfileAttr("JourneyType", "RPC");
                    let msisdn = SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Asset Billing Applet'].GetBusComp().GetFieldValue("Asset Num");
                    SiebelApp.S_App.SetProfileAttr("msisdn", msisdn);
                });

                $('div[aria-label="Billing account in Customer Account"] tbody')[0].addEventListener('click', function () {
                    setTimeout(function () {
                        let rowNum = SiebelApp.S_App.GetActiveView().GetActiveApplet('VHA SSJ Asset Billing Applet').GetBusComp().GetCurRowNum();
                        let siebCounter = $('div[aria-label="Billing account in Customer Account"]').find('.siebui-row-counter').text();
                        let delimOne = " - ";
                        let delimTwo = " of ";
                        let indDelimOne = siebCounter.indexOf(delimOne);
                        let recTotal = siebCounter.substring(indDelimOne + delimOne.length);
                        let indThree = recTotal.indexOf(delimTwo);
                        let recTotal2 = recTotal.substring(0, indThree);
                        document.getElementById('rec-cnt-table').innerText = recTotal2;
                        document.getElementById('rec-sel-cnt').innerText = rowNum;
                    }, 500);
                });

                $('div[aria-label="Billing account in Customer Account"] tbody')[2].addEventListener('click', function () {
                    setTimeout(function () {
                        let rowNum = SiebelApp.S_App.GetActiveView().GetActiveApplet('VHA SSJ Asset Billing Applet').GetBusComp().GetCurRowNum();
                        let siebCounter = $('div[aria-label="Billing account in Customer Account"]').find('.siebui-row-counter').text();
                        let delimOne = " - ";
                        let delimTwo = " of ";
                        let indDelimOne = siebCounter.indexOf(delimOne);
                        let recTotal = siebCounter.substring(indDelimOne + delimOne.length);
                        let indThree = recTotal.indexOf(delimTwo);
                        let recTotal2 = recTotal.substring(0, indThree);
                        document.getElementById('rec-cnt-table').innerText = recTotal2;
                        document.getElementById('rec-sel-cnt').innerText = rowNum;
                    }, 500);
                });
            }
            VHASSJBillingAccountPR.prototype.EndLife = function () {
                SiebelAppFacade.VHASSJBillingAccountPR.superclass.EndLife.apply(this, arguments);
            }
            return VHASSJBillingAccountPR;
        }
            ());
        return "SiebelAppFacade.VHASSJBillingAccountPR";
    })
}
