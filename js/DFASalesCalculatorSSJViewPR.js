if (typeof(SiebelAppFacade.DFASalesCalculatorSSJViewPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.DFASalesCalculatorSSJViewPR");
    define("siebel/custom/DFASalesCalculatorSSJViewPR", ["siebel/viewpr", "order!siebel/phyrenderer", "order!siebel/custom/VHAAppUtilities", "siebel/custom/bootstrap.min", "siebel/custom/DFASalesCalculatorSSJTemplate"],
        function () {
        var step1firstname = "";
        var step2lastname = "";
        var coveragecheckstatus = "";
        var remaininglines = 0;

        let MobilecurrentIndex = 0; 
        let TabletcurrentIndex = 0;
        let AccessorycurrentIndex = 0;
        let WearblecurrentIndex = 0;
        let FixedmodemIndex = 0;
        let ActiveTab = "mobile"; // accessory, Wearble, tablet

        let AlldevicesGrouped = [];
        let DevicesGrouped = [];
        let filteredDevices = [];

        let Tabletdata = [];
        let filteredTablets = [];

        let Accessoriesdata = [];
        let filteredAccessories = [];

        let Wearablesdata = [];
        let filteredWearables = [];

        let ModemData = [];
        let filteredmodems = [];

        let primaryConnect = [];
        let primaryUpgrade = [];
        let secondaryConnect = [];
        let secondaryUpgrade = [];

        let VhaCheckStore_Cur_Page = 1;
        let VhaCheckStore_Per_Page = 5;
        let checkstoredata = [];
        let productCode = "";

        var scJson = "";
        var currentRLI = [];

        let jsonplans;
        let jsonTabletMbbPlans;
        let jsonFixedPlans;
        let filterDevicePlans;
        let itemsPerPage = 3;
        let currPage = 0;
        let totalItems = 0;
        let totalPages = 0;
        let plans;
        let filterPlans;
        let selectedPlans = [];
        let lockedPlanCode = null;
        let propositionInitialized;
        let filteredExistingServices;
        let remainingEquipmentLimitCheck;
        let updEquipmentLimitCheck;
        let prepaymentAmount = 0;
        let totalPayOutAmount = 0;
        var ssjUpgradeType = "";
        let fixedCoverageCheckStatus = "N"; //dhana

        //Marvin
        let sProdConId = "";
        let sQuoteId = "";
        let sTempscJson = "";
        let sOptCustomized;
        let sSvcCount = 0;
        let resumeQuote = "N";
        let createQuoteCounter = 0;
		let vVHANewOrg = "";
		let ccLatitude = "";
		let ccLongitude = "";
        //SabeehaA
        var MSPpresent = "N";
        let CurrentTab = "";
        //vinay
        let Technologytype = "";
        let Maxattainablespeed = "";
        let PriorityNetwork = "";
        let CustomerSegment = ""; //dhana
        let eid = "";
        let sMSPAvailable = "N";
        let sAddr = "";
        var sResp = "";
        let selectedBA = "";
        let sManualAddr = "";
        var sManualAddrOutput = "";
        var addrResp = "";
        var ExistAddrPsma = [];
        var msisdnNum = "";
        var sId = ""; // added
        var fixlocid = ""; //vinay
        let DefaultListOfAddress = [];
		var allowAddToCart = false; //sowmya
        const MODEM_FIELDS =

            [{
                "productCode": '376883',
                "Index": 1,
                "Image": "NetComm device",
                "BrandName": "Apple",
                "ProductName": "Iphone 12",
                "StockStatus": "In stock",
                "Price": "12.00",
                "Description": "When you stay connected with us for 24 months. Max cost is $000.",
                "StoreStockLabel": "Store stock",
                "StoreStockButton": "Check store stock",
                "PrimaryButton": "Selected"
            }, {
                "productCode": '376hh33',
                "Index": 2,
                "Image": "NetComm device",
                "BrandName": "Samsung",
                "ProductName": "Iphone 13",
                "StockStatus": "In stock",
                "Price": "800.00",
                "Description": "When you stay connected with us for 24 months. Max cost is $000.",
                "StoreStockLabel": "Store stock",
                "StoreStockButton": "Check store stock",
                "PrimaryButton": "Select"
            }, {
                "productCode": '3763773',
                "Index": 3,
                "Image": "NetComm device",
                "BrandName": "Vodafone",
                "ProductName": "Iphone 15",
                "StockStatus": "In stock",
                "Price": "400.00",
                "Description": "When you stay connected with us for 24 months. Max cost is $000.",
                "StoreStockLabel": "Store stock",
                "StoreStockButton": "Check store stock",
                "PrimaryButton": "Select"
            }, {
                "productCode": '37hssa633',
                "Index": 4,
                "Image": "NetComm device",
                "BrandName": "Apple",
                "ProductName": "Iphone 14",
                "StockStatus": "In stock",
                "Price": "300.00",
                "Description": "When you stay connected with us for 24 months. Max cost is $000.",
                "StoreStockLabel": "Store stock",
                "StoreStockButton": "Check store stock",
                "PrimaryButton": "Select"
            }, {
                "productCode": '376gsryw33',
                "Index": 5,
                "Image": "NetComm device",
                "BrandName": "Apple",
                "ProductName": "Iphone 16",
                "StockStatus": "In stock",
                "Price": "100.00",
                "Description": "When you stay connected with us for 24 months. Max cost is $000.",
                "StoreStockLabel": "Store stock",
                "StoreStockButton": "Check store stock",
                "PrimaryButton": "Select"
            }, {
                "productCode": '37633fshs',
                "Index": 6,
                "Image": "NetComm device",
                "BrandName": "Apple",
                "ProductName": "Iphone 11",
                "StockStatus": "In stock",
                "Price": "500.00",
                "Description": "When you stay connected with us for 24 months. Max cost is $000.",
                "StoreStockLabel": "Store stock",
                "StoreStockButton": "Check store stock",
                "PrimaryButton": "Select"
            }
        ];

        SiebelAppFacade.DFASalesCalculatorSSJViewPR = (function () {

            function DFASalesCalculatorSSJViewPR(pm) {
                SiebelAppFacade.DFASalesCalculatorSSJViewPR.superclass.constructor.apply(this, arguments);
                this.GetPM().AttachPostProxyExecuteBinding("GetURL", VHACovergaeCheck, {
                    scope: this,
                    sequence: false
                });
            }

            SiebelJS.Extend(DFASalesCalculatorSSJViewPR, SiebelAppFacade.ViewPR);
            var MapShed = {
                Mobile: {
                    m5G: {
                        indoor: false,
                        outdoor: false
                    },
                    m5GSA: {
                        indoor: false,
                        outdoor: false
                    },
                    m5GNSA: {
                        indoor: false,
                        outdoor: false
                    },
                    m4G: {
                        indoor: false,
                        outdoor: false
                    },
                    m4GSA: {
                        indoor: false,
                        outdoor: false
                    },
                    m4GNSA: {
                        indoor: false,
                        outdoor: false
                    },
                    m3G: {
                        indoor: false,
                        outdoor: false
                    }
                },
                FWA: {
                    f4G: {
                        is4G: false
                    },
                    f5G: {
                        is5G: false
                    },
                    f5GSA: {
                        is5Gsa: false
                    },
                    f5GNSA: {
                        is5Gnsa: false
                    }
                }
            };

            DFASalesCalculatorSSJViewPR.prototype.Init = function () {
                SiebelAppFacade.DFASalesCalculatorSSJViewPR.superclass.Init.apply(this, arguments);
                SiebelApp.S_App.SetProfileAttr("ssjOrderId", ""); // added by Vinay kumar
                /****Quote-summary-Ganesh***/
                apilovurl = VHAAppUtilities.GetPickListValues("", "[List Of Values.Type]='VHA_REST_API_URL' AND [List Of Values.Active]='Y'", {
                    "All": "true"
                })[0].Description;
                if (window.location.href.indexOf("retail.vodafone") > 0) {
                    apilovurl = apilovurl.replace("care", "retail");
                } else if (window.location.href.indexOf("partnerportal") > -1) {
                    apilovurl = window.location.href.substr(0, window.location.href.indexOf("/siebel/app/retail/enu?")) + "/siebel/v1.0/service/";
                }
                /****END-Quote-summary-Ganesh***/

                //Marvin
                sProdConId = SiebelApp.S_App.GetProfileAttr("FromProdConfig");
                sQuoteId = SiebelApp.S_App.GetProfileAttr("SSJParentOrderId");
                resumeQuote = SiebelApp.S_App.GetProfileAttr("FromResumeQuote"); //Marvin : Added for Resume Quote
                SiebelApp.S_App.SetProfileAttr("ssjOrderId", sQuoteId); // added by VK
				vVHANewOrg = SiebelApp.S_App.GetProfileAttr("VHANewOrg");
            }

            DFASalesCalculatorSSJViewPR.prototype.ShowUI = function () {
                SiebelAppFacade.DFASalesCalculatorSSJViewPR.superclass.ShowUI.apply(this, arguments);

                //var AssetAppletId = SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Asset Form Applet"].GetFullId();
                //$("#" + AssetAppletId).before(`<div class = "vha-scj-asset-border"><div>`);

                if (SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Asset Form Applet']) {
                    $('#s_' + SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Asset Form Applet'].GetFullId() + '_div').addClass('displaynone');
                }
                if (SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Create Service Request Form Applet']) {
                    $("#" + SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Create Service Request Form Applet'].GetFullId()).addClass('displaynone');
                }

                MainTabsUI();
                DeviceTabUI();
                DevicesCarousel();
                TabletsMbbUI();
                AccessoryUI();
                WearblesUI();
                CartSummaryUI();
                CheckstorestockUI();
                FixedModemUI();
                FixedPlansUI();
                //harika-SBABU added for DFA
                //vVHANewOrg = SiebelApp.S_App.GetProfileAttr("VHANewOrg");
				if (vVHANewOrg == "TPG" || vVHANewOrg == "iiNet") {
					//YASH- defect fix CM-6686
					$('.nbnplanonlycheckbox').hide();
					$('.vha-scj-st3-mb-devicestabs').removeClass('Mobiletab').addClass('Mobiletab');
				var domId = $(".vha-scj-tablets-tab").find(".vha-scj-no-devices-text");
				if(domId != "" || domId != null)
				{
					var domText = $(domId).text();
					if(domText == "No Results Found")
					{
					$('.vha-scj-shipp-postal-cont').removeClass('forcehide').addClass('forcehide');	
					$('.vha-scj-brand-filter').removeClass('forcehide').addClass('forcehide');
					$('.vha-scj-carousel-header').removeClass('forcehide').addClass('forcehide');	
					$('.vha-scj-carousel-container').removeClass('forcehide').addClass('forcehide');
					$('.vha-scj-no-devices-box').removeClass('forcehide').addClass('forcehide');
					// $(".vha-scj-tablets-tab").removeClass('Mobiletab1').addClass('Mobiletab1');
					$(".vha-scj-mobiletab").append("No products available.");
					$(".vha-scj-tablets-tab").append("No Tablets available.");
					$(".vha-scj-wearbles-tab").append("No Wearables available.");
                    $(".vha-scj-accessory-tab").append("No Accessories available.");
					//$(".Mobiletab1").append("No products available");
					}
				}
                }
				 if (vVHANewOrg == "TPG" && vVHANewOrg != "iiNet")
				{
				$("#messagecontent").hide();
				$('.vha-meaaage-content').append("So I can process your request I need to let you know we collect, use and store your personal information in accordance with the Australian Privacy Act and our privacy policy which is available on the TPG website.");
				
				}
			 if (vVHANewOrg != "TPG" && vVHANewOrg == "iiNet")
				{
				$("#messagecontent").hide();
				$('.vha-meaaage-content').append("So I can process your request I need to let you know we collect, use and store your personal information in accordance with the Australian Privacy Act and our privacy policy which is available on the iiNet website.");
				
				}
                //loading icon
                const loadingIconHtml = ` <div id="loadingIcon" style="
						   position: fixed;
						   top: 50%;
						   left: 50%;
						   transform: translate(-50%, -50%);
						   background-color: transparent;
						   padding: 20px;
						   z-index: 10000;
						   display: none;
					   ">
					   <img id="loading" src="images/custom/VHAloadingAjax.gif" style="
											   border-radius: 25px;
											   box-sizing: unset;
											   border: unset;
											   background-size: 50px;
											   height: 50px;
											   width: 50px;">
					   </div>`;

                $('.vha-scj-parent-cont').append(loadingIconHtml);
                const totalBoxes = 8; // Change this number as needed
                const boxesPerPage = 4;
                let currentPage = 1;

                function renderBoxes() {
                    const boxContainer = document.getElementById('boxContainer');
                    boxContainer.innerHTML = '';

                    const start = (currentPage - 1) * boxesPerPage;
                    const end = Math.min(start + boxesPerPage, totalBoxes);

                    for (let i = start; i < end; i++) {
                        const box = document.createElement('div');
                        box.className = 'boxx';
                        box.innerText = i + 1;
                        box.innerHTML = `<div class="availableplansdetailContainers">
		   <div class="section1">
			   <div class="part1">
				   <div class="value1 Heading-H1-strong"><span id="datavalue">50</span><span id="data" class="ParagraphBody2Strong">Gb</span></div>
			   </div>
			   <div class="part2">
				   <div class="pricedetails">
				   <div class="value1 strikethrough strikethroughpart2"><span id="permonthvalue">$49</span></div>
				   <div class="value1 Heading-H1-strong"><span id="permonthoffervalue" class="ParagraphBody2Strong">$</span><span id="data" class="Heading-H1-strong">40</span></div>
				   <div class="ParagraphBody2">per month</div>
				   </div>
			   </div>
		   </div>
		   <div class="plandetails">
			   <div class="heading5 plannameclass" id="palanname">Small Plan</div>
		   </div>
							   <div class="plandetailsitemsmain">
								   <div class="plandetailsitems">
											   <div class="plandetailsitemsrow">
												 <div><img src="images/custom/vha-scj-Success_24_24.svg"></div>
												 <div class="ParagraphBody2">Contract type:</div>
												 <div id="nationalcalls "class="value ParagraphBody2Strong">Month to month</div>
											   </div>
											   <div class="plandetailsitemsrow">
												 <div><img src="images/custom/vha-scj-Success_24_24.svg"></div>
												 <div class="ParagraphBody2">National calls:</div>
												 <div id="nationalcalls "class="value ParagraphBody2Strong">Unlimited</div>
											   </div>
											   <div class="plandetailsitemsrow">
												<div ><img src="images/custom/vha-scj-Success_24_24.svg"></div>
												 <div class="ParagraphBody2">National SMS:</div>
												 <div id="nationalsm"class="value ParagraphBody2Strong">Unlimited</div>
											   </div>
											   <div class="plandetailsitemsrow">
												 <div ><img src="images/custom/vha-scj-Success_24_24.svg"></div>
												 <div class="ParagraphBody2">IDD Zone 1:</div>
												 <div id="idzone1"class="value ParagraphBody2Strong">Included</div>
											   </div>
											   <div class="plandetailsitemsrow">
												 <div ><img src="images/custom/vha-scj-Success_24_24.svg"></div>
												 <div class="ParagraphBody2">IDD Zone 2:</div>
												 <div id="idzone2"class="value ParagraphBody2Strong">Not Included</div>
											   </div>
											   <div class="plandetailsitemsrow">
												 <div><img src="images/custom/vha-scj-warning_24_24.svg"></div>
												 <div class="ParagraphBody2">Data:</div>
												 <div id="idzone2"class="value ParagraphBody2Strong">30GB</div>
											   </div>
								   </div>
								   <div class="SelectbuttonContainer">
									   <button id="vha-scj-select-plan" class="planselectbutton ParagraphBody1">Select</button>
								   </div>
								   <div class="criticalinfoSummary">
									   <div><a id="criticalinfolink" href="nolink" class="Paragraph-Body2-Underline">Critical Information Summary</a></div>
									   <div><a id="rateandcharges" href="nolink" class="Paragraph-Body2-Underline">Rates and Charges</a></div>
								   </div>
								   <div class="End"></div>
							   </div>
	   </div>`
                            boxContainer.appendChild(box);
                    }
                }

                function renderPagination() {
                    const pagination = document.getElementById('pagination');
                    pagination.innerHTML = '';

                    const totalPages = Math.ceil(totalBoxes / boxesPerPage);

                    const leftBtn = document.createElement('button');
                    leftBtn.innerText = '<';
                    leftBtn.disabled = currentPage === 1;
                    leftBtn.onclick = () => {
                        if (currentPage > 1) {
                            currentPage--;
                            updateDisplay();
                        }
                    };
                    pagination.appendChild(leftBtn);

                    for (let i = 1; i <= totalPages; i++) {
                        const pageBtn = document.createElement('button');
                        pageBtn.innerText = i;
                        if (i === currentPage)
                            pageBtn.classList.add('active');
                        pageBtn.onclick = () => {
                            currentPage = i;
                            updateDisplay();
                        };
                        pagination.appendChild(pageBtn);
                    }

                    const rightBtn = document.createElement('button');
                    rightBtn.innerText = '>';
                    rightBtn.disabled = currentPage === totalPages;
                    rightBtn.onclick = () => {
                        if (currentPage < totalPages) {
                            currentPage++;
                            updateDisplay();
                        }
                    };
                    pagination.appendChild(rightBtn);
                }

                function updateDisplay() {
                    // renderBoxes();
                    // renderPagination(); raj changes for plans commented
                }

                //updateDisplay();
                $('.vha-scj-siebelapplet1').hide();
                $('.resultfordividertop').hide(); // added by vinay
                $('.coveragecheckresultscontainer').hide(); // added by vinay
                $('#vha-scj-step2-address').addClass("new-step2-addr");
                $('#mobilecoveragecheckresultfx').addClass("displaynone");
                var sExistCustAddr = SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Account Id");
                if (sExistCustAddr != "") {
                    $('.vha-scj-step2-search-box').removeClass('displaynone');
                    $('#mobilecoveragecheckresultfx').removeClass("displaynone"); // vinay; for fixed
                    $('#vha-scj-step2-address').addClass("existing-step2-addr");
		    $('#vha-scj-step2-address').removeClass("new-step2-addr");
                    var ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                    var Inputs = SiebelApp.S_App.NewPropertySet();
                    var Outputs = SiebelApp.S_App.NewPropertySet()
                        Inputs.SetProperty("ProcessName", "VHA Fetch Cust Addr WF");
                    Inputs.SetProperty("CustomerAccountId", sExistCustAddr);
                    Outputs = ser.InvokeMethod("RunProcess", Inputs);
                    var Result = Outputs.GetChildByType("ResultSet");
                    var OutpuXMLDoc = Result.GetProperty("XML Doc");
                }
                if (OutpuXMLDoc) {
                    //var DefaultListOfAddress =[];
                    var DynamicListOfAddress = [];
                    var xmlDoc = $.parseXML(OutpuXMLDoc);
                    var $xml = $(xmlDoc);
                    $xml.find("Account").each(function () {
                        var sBillingLength = $(this).find("VfBillingAccount").length;
                        $(this).find("ListOfVfBillingAccount").each(function () {
                            $(this).find("VfBillingAccount").each(function () {

                                $(this).find("ListOfVFBillingAccount_BusinessAddress").each(function () {
                                    $(this).find("VFBillingAccount_BusinessAddress").each(function () {
                                        var obj = {};
                                        var addrObj = {};
                                        obj.fullAddress = $(this).find("CalFullAddress").text();
                                        obj.fullAddress += ' (Billing Address)';
                                        //DynamicListOfAddress.push(obj);
                                        DefaultListOfAddress.push(obj);
                                        addrObj.address_identifier = $(this).find("DPID").text(); // added by vinay kumar
                                        addrObj.latitude = $(this).find("Latitude").text();
                                        addrObj.longitude = $(this).find("Longitude").text();
                                        addrObj.postcode = $(this).find("PostalCode").text();
                                        addrObj.state_territory = $(this).find("State").text();
                                        addrObj.locality_name = $(this).find("City").text();
                                        addrObj.addressStreetType = $(this).find("AddressStreetType").text();
                                        addrObj.unitType = $(this).find("AddressFloorType").text();
                                        addrObj.streetName = $(this).find("StreetAddress").text(); // added VK
                                        addrObj.sBuildingNumber = $(this).find("StreetAddress2").text(); // added VK
                                        addrObj.unitNumber = $(this).find("AddressFloor").text();
                                        addrObj.buildingName = $(this).find("AddressBuilding").text();
                                        addrObj.VHAFullAddressPIC = $(this).find("CalFullAddress").text();
                                        addrObj.VHAFullAddressPIC += ' (Billing Address)';
                                        ExistAddrPsma.push(addrObj);
                                    });

                                });
                            });
                        });
                        $(this).find("ListOfCutAddress").each(function () {
                            $(this).find("CutAddress").each(function () {
                                var obj = {};
                                var addrObj = {};
                                obj.fullAddress = $(this).find("VHAFullAddressPIC").text();
								obj.serviceAddr = $(this).find("VHAServiceAddressFlag").text();
                                obj.shippingAddr = $(this).find("ShipmentAddressFlag").text();
                                if (obj.shippingAddr === "Y") {
                                    obj.fullAddress += ' (Shipping Address)';
                                }
                                else if (obj.serviceAddr === "Y") {
								   obj.fullAddress += ' (Service Address)';
                                }								
								else {
                                    obj.fullAddress += ' (Customer Address)';
                                }
                                DefaultListOfAddress.push(obj);

                                addrObj.address_identifier = $(this).find("DPID").text(); // added by vinay kumar
                                addrObj.latitude = $(this).find("Latitude").text();
                                addrObj.longitude = $(this).find("Longitude").text();
                                addrObj.postcode = $(this).find("PostalCode").text();
                                addrObj.state_territory = $(this).find("State").text();
                                addrObj.locality_name = $(this).find("City").text();
                                addrObj.addressStreetType = $(this).find("AddressStreetType").text();
                                addrObj.unitType = $(this).find("AddressFloorType").text();
                                addrObj.streetName = $(this).find("StreetAddress").text(); // added VK
                                addrObj.sBuildingNumber = $(this).find("StreetAddress2").text(); // added VK
                                addrObj.unitNumber = $(this).find("AddressFloor").text();
                                addrObj.shippingAddr = $(this).find("ShipmentAddressFlag").text();
                                addrObj.buildingName = $(this).find("AddressBuilding").text();
								addrObj.serviceAddr = $(this).find("VHAServiceAddressFlag").text();
                                addrObj.VHAFullAddressPIC = $(this).find("VHAFullAddressPIC").text();
                                if (addrObj.shippingAddr === "Y") {
                                    addrObj.VHAFullAddressPIC += ' (Shipping Address)';
                                } 
								else if (addrObj.serviceAddr === "Y") {
								   addrObj.VHAFullAddressPIC += ' (Service Address)';
                                } 
								else {
                                    addrObj.VHAFullAddressPIC += ' (Customer Address)';
                                }
                                ExistAddrPsma.push(addrObj);
                            });
                        });
                    });
                    updateselectAddress("selectexistingAddress");
                }

                //Marvin: To load correct view after Prod Config
                if (sQuoteId !== "" && sProdConId === sQuoteId) {
                    sOptCustomized = `<option value="customize">Customize</option>`;
                    setTimeout(function () {
                        document.getElementById("vha-scj-step2-nextButton").click();
                        //$(".vha-scj-step3-nxt").click();
                        console.log("timeout");
                    }, 1000);

                    var wfBSS = SiebelApp.S_App.GetService("Workflow Process Manager");
                    var wfInput = SiebelApp.S_App.NewPropertySet();

                    var config = {};
                    config.async = true; // Enable asynchronous call
                    config.scope = this; // Set the scope for the callback function
                    config.cb = function (methodName, inputPS, outputPS) {
                        console.log(outputPS.GetChild(0).GetChild(0).GetChild(0));
                        if (outputPS.GetChild(0).GetChild(0).GetChild(0).GetChildCount() > 0) {
                            let sRetJson = outputPS.GetChild(0).GetChild(0).GetChild(0).GetChild(0).propArray.CartDetails;
                            const sSetRetscJson = JSON.parse(sRetJson);
                            const sTempRetscJson = JSON.parse(sRetJson);
                            scJson = sSetRetscJson;
                            sTempscJson = sTempRetscJson;
                            //Update retrievejson after prod config
                            fnCartUpdfrProdCon(sQuoteId);

                            //Marvin: Remove the Root to be populated later.
                            if (scJson.QuoteHeader.RootItem !== undefined) {
                                scJson.QuoteHeader.RootItem.splice(0, scJson.QuoteHeader.RootItem.length)
                            }
                            let sTempRootCount = sTempscJson.QuoteHeader.RootItem.length;
                            //Loop through Retrieve Json file
                            for (let j = 0; j <= sTempRootCount - 1; j++) {
                                sSvcCount = sSvcCount + 1;
                                currentRLI = [];
                                currentRLI.push(sTempscJson.QuoteHeader.RootItem[j]);
                                $(".vha-scj-step3-nxt").click();
                                scJson.QuoteHeader.RootItem.splice(0, scJson.QuoteHeader.RootItem.length);
                                if (j === sTempRootCount - 1) {
                                    scJson = sTempscJson;
                                    //sProdConId = "";
                                    sSvcCount = 0;
                                    //Marvin: reset Resume Quote param
                                    resumeQuote = "N";
                                    SiebelApp.S_App.SetProfileAttr("FromResumeQuote", "N");
                                    //reset cuurentrli
                                    let Temp_scJson = JSON.parse(JSON.stringify(OriginalJSON()));
                                    currentRLI = [];
                                    currentRLI.push(Temp_scJson.QuoteHeader.RootItem[0]);
                                    currentRLI[0].Id = 'QLI-' + (scJson.QuoteHeader.RootItem.length + 1);
                                    currentRLI[0].SrvType = "New Service";
                                }
                            }
                        }
                    };
                    wfInput.SetProperty("ProcessName", "VHA SSJ Upsert Query Cart Details Process WF");
                    wfInput.SetProperty("Object Id", sQuoteId);
                    //wfInput.SetProperty("Object Id","3-CPQLE67");//for Testing
                    wfInput.SetProperty("Method", "Query");
                    wfInput.SetProperty("RecordType", "JSON");
                    console.log(wfInput);
                    wfBSS.InvokeMethod("RunProcess", wfInput, config);
                } else { //Marvin: To disable Configure Selected Services on initial login
                    if (document.querySelectorAll(".cart-container").length == 0) {
                        $(".vha-scj-step3-cfg-slcd-serv").addClass("btnDisabled");
                    }
                    //Marvin: To disable Configure Selected Services on initial login
                    sOptCustomized = `<option value="customize" disabled="disabled">Customize</option>`;
                }

            } //end of ShowUI

            DFASalesCalculatorSSJViewPR.prototype.BindData = function (bRefresh) {
                SiebelAppFacade.DFASalesCalculatorSSJViewPR.superclass.BindData.apply(this, arguments);
            }

            DFASalesCalculatorSSJViewPR.prototype.BindEvents = function () {
                SiebelAppFacade.DFASalesCalculatorSSJViewPR.superclass.BindEvents.apply(this, arguments);

                /*$("body").on("click", "#rem-promo-btn", function () {
                let btnDataId = $('#rem-promo-btn')[0].getAttribute("data-id");
                if(scJson.QuoteHeader.RootItem.length > 0){	GetPromoDetails(btnDataId,"",scJson.QuoteHeader.RootItem,"New");
                }
                if(scJson.QuoteHeader.ExistingServices[0]){	GetPromoDetails(btnDataId,"",scJson.QuoteHeader.ExistingServices[0],"Modify");
                }
                $(".rempromocode-header-modal").remove();
                });*///Marvin
                $('.vha-quote-btn-sec').on('click', 'button', function () {
                    $('#vha-msg-ln').addClass("displaynone");
                });
				$(document).on("click",".vha-ign-percollapseimg",function(){
					$(this).addClass('VHAIGNDisplayNone');
					$(this).prev().removeClass('VHAIGNDisplayNone');
					var section = document.querySelector('.vha-fixed-result-container');
					section.classList.add('VHAIGNDisplayNone');
				});
				$(document).on("click",".vha-ign-perexpimg",function(){
					$(this).addClass('VHAIGNDisplayNone');
					$(this).next().removeClass('VHAIGNDisplayNone');
					var section = document.querySelector('.vha-fixed-result-container');
					section.classList.remove('VHAIGNDisplayNone');	
				});

                $('#selectexistingAddress, #selectexistingAddressfx').on('change', function (e) { // added by vinay kumar
                    selectedBA = $(this).val();
                    if (selectedBA != "Select") {
                        existingAddressPSMACall(selectedBA);
                    }
                });
                $('.vha-accessory-pay-term').on('change', function () {
                    const accPaymentTerm = document.querySelectorAll('#vha-scj-accessory-tab .vha-scj-info .device-total-cost')
                        const accTerm = $('.vha-accessory-pay-term').val();
                    let monthlyRrp = "";
                    accPaymentTerm.forEach(term => {
                        monthlyRrp = parseInt(term.attributes.accrrp.textContent) / parseInt(accTerm);
                        term.textContent = "$" + monthlyRrp.toFixed(2);
                    });
					const accPaymentTerms = document.querySelectorAll('#vha-scj-accessory-tab .vha-scj-info .vha-scj-accessories-term');
					accPaymentTerms.forEach(term => {
						term.textContent = accTerm;				
					});
                });
                $(document).on("change", '.vha-scj-devicecare-select', function () {
                    const $card = $(this).closest('.vha-scj-card');
                    const dvcType = $card.closest('.carosuel-main').data('id');
                    let dvcCareSelect = $card.find(".vha-scj-device-care-field select option:selected").text().trim(); //Marvin: Added for CM-5582
                    let dvcCareId = $card.find(".vha-scj-device-care-field select option:selected").val();
                    let dvcCarePrice = $card.find(".vha-scj-device-care-field select option:selected").attr('data-price') || "0.00";

                    if (dvcCareSelect !== 'None') {
                        if (dvcType === "mobile") {
                            if (currentRLI[0].DeviceItem[0]) {
                                currentRLI[0].DeviceItem[0].Insurance = dvcCareSelect;
                                currentRLI[0].DeviceItem[0].insurId = dvcCareId;
                                currentRLI[0].DeviceItem[0].InsPri = dvcCarePrice;
                            }
                        } else if (dvcType === "tablet") {
                            if (currentRLI[0].TabletItem[0]) {
                                currentRLI[0].TabletItem[0].Insurance = dvcCareSelect;
                                currentRLI[0].TabletItem[0].insurId = dvcCareId;
                                currentRLI[0].TabletItem[0].InsPri = dvcCarePrice;
                            }
                        } else {
                            if (currentRLI[0].SecondaryItem[0]) {
                                currentRLI[0].SecondaryItem[0].Insurance = dvcCareSelect;
                                currentRLI[0].SecondaryItem[0].insurId = dvcCareId;
                                currentRLI[0].SecondaryItem[0].InsPri = dvcCarePrice;
                            }
                        }
                    }
                });
                $(document).on("click", 'button[title="Check Address with Fixed List Applet:Select"]', function () {
                    setTimeout(function () {
                        fixlocid = SiebelApp.S_App.GetProfileAttr("fixlocid"); //vinay
                        var ser = SiebelApp.S_App.GetService("VF BS Process Manager");
                        var psInp = SiebelApp.S_App.NewPropertySet();
                        psInp.SetProperty("Service Name", "VF REST API Wrapper Service");
                        psInp.SetProperty("OrderId", sQuoteId);
                        psInp.SetProperty("Method Name", "GetOneSQRespPega");
                        sManualAddrOutput = ser.InvokeMethod("Run Process", psInp);
                        sManualAddr = sManualAddrOutput?.childArray?.[0]?.propArray?.formed_fulladdress !== "undefined" ? sManualAddrOutput.childArray[0].propArray.formed_fulladdress : '';
                        $('#vha-scj-step2-address').val(sManualAddr);
                        $('#vha-scj-step2-address-fixed').val(sManualAddr);
                        if (sManualAddrOutput != "") {
                            VHACovergaeCheck();
                            $("#step2divider").addClass("displaynone");
                            //Mobile//
                            $("#mobileinitailtext").addClass("displaynone");
                            $(".Mobilecoverageresultcontainer").removeClass("displaynone");
                            $('.resultfordividertop').show(); // added by vinay
                            $('.coveragecheckresultscontainer').show(); // added by vinay
                            $('#mobileresultfound').addClass('displaynone'); // added by vinay
                            $('#fixedwirelessresultfound').addClass('displaynone'); // added by vinay
                            $(".resultforcontainerparent").removeClass("displaynone");
                            //Fixed//
                            $("#fixedinitailtext").addClass("displaynone");
                            $(".fixedcoverageresultcontainer").removeClass("displaynone");
                            //FixedWirelsess//
                            $("#fixedwirelessinitailtext").addClass("displaynone");
                            $(".fixedwirelesscoverageresultcontainer").removeClass("displaynone");
                            $('#resultforvalue').text(sManualAddr);
                            $(".vha-fixed-result-container").removeClass("displaynone"); // vinay: for fixed
                            $(".vha-coverage-address-fx").addClass("displaynone"); // vinay: for fixed
                            $('#fixedcoveragecheckaddress').text(sManualAddr); // vinay: for fixed
                            PriorityNetwork = sManualAddrOutput?.childArray?.[0]?.propArray?.Serv_PriorityNetwork !== "undefined" ? sManualAddrOutput.childArray[0].propArray.Serv_PriorityNetwork : '';
                            var InternetlocationID = sManualAddrOutput?.childArray?.[0]?.propArray?.NBN_Location_Id !== "undefined" ? sManualAddrOutput.childArray[0].propArray.NBN_Location_Id : '';
                            Technologytype = sManualAddrOutput?.childArray?.[0]?.propArray?.NBN_primaryAccessTech !== "undefined" ? sManualAddrOutput.childArray[0].propArray.NBN_primaryAccessTech : '';
                            Maxattainablespeed = sManualAddrOutput?.childArray?.[0]?.propArray?.NBN_mas !== "undefined" ? sManualAddrOutput.childArray[0].propArray.NBN_mas : '';
                            var sNewdevlop = sManualAddrOutput?.childArray?.[0]?.propArray?.NBNCharge !== "undefined" ? sManualAddrOutput.childArray[0].propArray.NBNCharge : '';
                            var sSerclass = sManualAddrOutput?.childArray?.[0]?.propArray?.ServiceabilityClass !== "undefined" ? sManualAddrOutput.childArray[0].propArray.ServiceabilityClass : '';
                            $('#preferredwholesaler').text(PriorityNetwork);
                            $('#preferredwholesalerfx').text(PriorityNetwork);
                            $('#serviceClass').text(sSerclass); //added by vinay kumar
                            $('#serviceClassfx').text(sSerclass); //added by vinay kumar
                            if (PriorityNetwork === "NBN") {
                                $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`); //added by vinay kumar
                                $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`);
                                $('.fixednbndetails').text(PriorityNetwork + " details");
                                $('.fixnbndetails').text(PriorityNetwork + " details");
                            } else if (PriorityNetwork === "VISION") {
                                $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`); //added by vinay kumar
                                $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`);

                                $('.fixednbndetails').text(PriorityNetwork + " details");
                                $('.fixnbndetails').text(PriorityNetwork + " details");
                            } else if (PriorityNetwork === "OPTICOMM") {
                                $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`); //added by vinay kumar
                                $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`);
                                $('.fixednbndetails').text(PriorityNetwork + " details");
                                $('.fixnbndetails').text(PriorityNetwork + " details");
                            } else {
                                $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`); //added by vinay kumar
                                $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`);
                                $('.fixednbndetails').hide();
                                $('.fixnbndetails').hide();
                            }
                            $('#internetlocationID').text(InternetlocationID);
                            $('#internetlocationIDfx').text(InternetlocationID);
                            if (sNewdevlop != "" && sNewdevlop != null) {
                                $('#newdevelopment').text('$' + sNewdevlop);
                                $('#newdevelopmentfx').text('$' + sNewdevlop);
                            } else {
                                $('#newdevelopment').text(sNewdevlop);
                                $('#newdevelopmentfx').text(sNewdevlop);
                            }
                            $('#technologytype').text(Technologytype);
                            $('#technologytypefx').text(Technologytype);
                            $('#maxattainablespeed').text(Maxattainablespeed);
                            $('#maxattainablespeedfx').text(Maxattainablespeed);
                            $('#fibreupgrade').text("");
                            $('#fibreupgradefx').text("");
                            $('#fixedresultfound').addClass('displaynone'); //added by vinay kumar
                            coveragecheckstatus = "Done";
                            fixedPlansRendering(); //fixedplans - dhana
                        }
                    }, 1000);

                }); // ended button
                //cart summary accrodion
                $('.accordion-header').click(function () {
                    const Accrbody = $(this).next('.accordion-body');
                    const Accrarrow = $(this).find('.arrow-icon');

                    Accrbody.slideToggle();
                    Accrarrow.toggleClass('rotate');
                });
						   
			    // YASH- Observe DOM changes and click accordion when banner shows CM6687
			    const observer = new MutationObserver(() => {
			    if ($('#vha-msg-ln').is(':visible')) {
			    	$('.accordion-header').eq(1).trigger('click');
			    	observer.disconnect(); // Stop observing after first expansion
			    	}
			    });
			    observer.observe(document.body, { childList: true, subtree: true });
		       //Yash Code end
		   
                //no results found
                $('.vha-scj-step3-searchicon').on('click', function () {
                    if (ActiveTab === "mobile") {
                        let value = $('.vha-scj-search-mobile').val().toLowerCase().trim();
                        filteredDevices = DevicesGrouped.filter(device =>
                                device.name.toLowerCase().includes(value));
                        if (filteredDevices.length > 0) {
                            //CreateDeviceTiles(searcheddevice, "mobile");
                            MobilecurrentIndex = 0;
                            updateCarousel(ActiveTab, MobilecurrentIndex);
                        } else {
                            //CreateDeviceTiles([], "mobile");
                            MobilecurrentIndex = 0;
                            updateCarousel(ActiveTab, MobilecurrentIndex);
                        }
                    } else if (ActiveTab === "tablet") {
                        let value = $('.vha-scj-search-tablet').val().toLowerCase().trim();
                        filteredTablets = Tabletdata.filter(device =>
                                device.name.toLowerCase().includes(value));
                        if (filteredTablets.length > 0) {
                            //CreateDeviceTiles(searcheddevice, "tablet");
                            TabletcurrentIndex = 0;
                            updateCarousel(ActiveTab, TabletcurrentIndex);
                        } else {
                            //CreateDeviceTiles([], "tablet");
                            TabletcurrentIndex = 0;
                            updateCarousel(ActiveTab, TabletcurrentIndex);
                        }

                    } else if (ActiveTab === "accessory") {
                        let value = $('.vha-scj-search-accessory').val().toLowerCase().trim();
                        filteredAccessories = Accessoriesdata.filter(obj =>
                                obj.propArray["Device Name"].toLowerCase().includes(value));
                        if (filteredAccessories.length > 0) {
                            //CreateAccessoryTiles(searcheddevice);
                            AccessorycurrentIndex = 0;
                            updateCarousel(ActiveTab, AccessorycurrentIndex);
                        } else {
                            //CreateAccessoryTiles([]);
                            AccessorycurrentIndex = 0;
                            updateCarousel(ActiveTab, AccessorycurrentIndex);
                        }
                    }
                    //Marvin - fixed modem
                    else if (ActiveTab === "fixedModem") {
                        let value = $('.vha-scj-search-modem').val().toLowerCase().trim();
                        filteredmodems = ModemData.filter(obj =>
                                obj.propArray["sSrcProdName"].toLowerCase().includes(value));
                        if (filteredmodems.length > 0) {
                            FixedmodemIndex = 0;
                            updateCarousel(ActiveTab, FixedmodemIndex);
                        } else {
                            FixedmodemIndex = 0;
                            updateCarousel(ActiveTab, FixedmodemIndex);
                        }
                    } else {
                        let value = $('.vha-scj-search-Wearble').val().toLowerCase().trim();
                        filteredWearables = Wearablesdata.filter(device =>
                                device.name.toLowerCase().includes(value));
                        if (filteredWearables.length > 0) {
                            //CreateWearbleTiles(searcheddevice,"Wearble");
                            WearblecurrentIndex = 0;
                            updateCarousel(ActiveTab, WearblecurrentIndex);
                        } else {
                            //CreateWearbleTiles([],"Wearble");
                            WearblecurrentIndex = 0;
                            updateCarousel(ActiveTab, WearblecurrentIndex);
                        }
                    }
                });
                //check store stock
                $('.vha-scj-check-str-popup-pagination-controls').hide();
                const $modal = $('.vha-scj-check-str-popup-overlay');
                $('.vha-scj-carousel').on('click', '.vha-scj-check-stock-store', function () {
                    $('.vha-scj-check-str-popup-input').val('');
                    const $card = $(this).closest('.vha-scj-card');
                    productCode = $card.data('product-id');
                    let devicename = $card.find('.vha-scj-model').text();
                    let deviceStorage = $card.find('.vha-scj-storage-select').val(); //Marvin: Added for CM-5582
                    let deviceColor = $card.find('.vha-scj-colour-select').val(); //Marvin: Added for CM-5582
                    let deviceDetails = "";
                    //Marvin: Added for CM-5582
                    if (!deviceColor && !deviceStorage) {
                        deviceDetails = devicename;
                    } else if (deviceColor && !deviceStorage) {
                        deviceDetails = devicename + " " + deviceColor;
                    } else {
                        deviceDetails = devicename + " " + deviceColor + ", " + deviceStorage;
                    }
                    $modal.find('.vha-scj-check-str-popup-device').text(deviceDetails); //Marvin: Updated for CM-5582
                    //$modal.find('.vha-scj-check-str-popup-device').text(devicename);
                    $modal.show();
                });

                $modal.find('.vha-scj-check-str-popup-close-icon, .vha-scj-check-str-popup-close-btn').on('click', function () {
                    $modal.hide();
                    $modal.find('.vha-scj-check-str-popup-table').hide();
                    $modal.find('.vha-scj-check-str-popup-pagination-controls').hide();
                    $modal.find('.vha-scj-check-str-popup-pagination-info').text('');
                });
                $modal.find('.vha-scj-check-str-popup-prev').on('click', function () {
                    if (VhaCheckStore_Cur_Page > 1)
                        renderTable(VhaCheckStore_Cur_Page - 1);
                });

                $modal.find('.vha-scj-check-str-popup-next').on('click', function () {
                    const totalPages = Math.ceil(checkstoredata.length / VhaCheckStore_Per_Page);
                    if (VhaCheckStore_Cur_Page < totalPages)
                        renderTable(VhaCheckStore_Cur_Page + 1);
                });

                $modal.on('keydown', '.vha-scj-check-str-popup-hours', function (e) {
                    if (e.key === 'ArrowRight') {
                        this.scrollLeft += 20;
                    } else if (e.key === 'ArrowLeft') {
                        this.scrollLeft -= 20;
                    }
                });
                $('.show-current-device-toggle').on('change', function () {
                    const isChecked = $(this).is(':checked');
                    //const mobileTab = $('.carosuel-main[data-id="mobile"]');
                    const tabContainer = $(this).closest(`.carosuel-main[data-id="${ActiveTab}"]`);
                    const gridContainer = tabContainer.find('.exsiting-cust-curr-devInfo');
                    gridContainer.removeClass('ssj-one-column ssj-two-column');
                    if ($(this).is(":checked")) {
                        gridContainer.addClass('ssj-two-column');
                        tabContainer.find('.existing-services-info-main').removeClass('displaynone');
                    } else {
                        gridContainer.addClass('ssj-one-column');
                        tabContainer.find('.existing-services-info-main').addClass('displaynone');
                    }

                });
                //device pay Out : Hari
                //$(".ssj-payOutDevice").on("change", function () {
                $('.existing-services-info-main').on('change', '.ssj-payOutDevice', function () {
                    const isChecked = $(this).is(":checked");
                    const isMobile = ActiveTab === "mobile" && filteredExistingServices.SiebelProdType === "Voice";
                    const isTablet = ActiveTab === "tablet" && filteredExistingServices.SiebelProdType === "MBB";

                    if ((isMobile || isTablet) && filteredExistingServices.ListOfAssetLineItemGPP.AssetLineItemGPP) {
                        const asset = filteredExistingServices.ListOfAssetLineItemGPP.AssetLineItemGPP;
                        const deviceCode = $(this).attr('data-integrationId');
                        const name = $(this).attr('data-name');
                        if (isChecked) {
                            // Add to array
                            const payoutAmt = $(this).attr('data-payoutAmt');
                            const matchedDeviceObj = {
                                ModelName: name,
                                Devicecode: deviceCode,
                                payoutAmt: payoutAmt,
                                Type: isMobile ? "mobile" : "tablet",
                            };

                            // Avoid duplicates
                            const exists = currentRLI[0].PayoutDevice.some((d) => d.Devicecode === deviceCode);
                            if (!exists) {
                                currentRLI[0].PayoutDevice.push(matchedDeviceObj);
                            }
                        } else {
                            // Remove from array if uncheck
                            currentRLI[0].PayoutDevice = currentRLI[0].PayoutDevice.filter((d) => d.Devicecode !== deviceCode);
                        }
                    }
                });
                // Device view EEF : Hari
                $('.ssj-info-eef-btn').off('click').on('click', function () {
                    const vhaAssetId = filteredExistingServices.AssetId;
                    SiebelApp.S_App.SetProfileAttr("vha_assetId", vhaAssetId);
                    $('[aria-label="Asset Form Applet:Display EEF & MPP"]').trigger("click"); //dhana changed title
                    setTimeout(function () {
                        $('span.ui-dialog-title:contains("EEF and MPP")').parent().parent().addClass('vha-parent-eef-div'); // added by vinay kumar ///dhana changed title
                        $('span.ui-dialog-title:contains("EEF and MPP")').addClass('vha-title-span'); //dhana changed title
                        $('.vha-title-span').hide();
                    }, 2000);
                });
                //same as coverage check
                $(".vha-scj-shipp-postal-chckbx").on("change", function () {
                    if (!$(this).is(":checked"))
                        return;
                    let addrr = $('#mobilecoveragecheckaddressId').text().split(',').at(-1).trim();
                    if (addrr === '')
                        return;
                    if (ActiveTab === 'mobile') {
                        $('#vha-scj-shipp-postal-code-mobile').val(addrr);
                        let visibleMobileCodes = getVisibleProductCodes();
                        callStockCheckWorkflow(visibleMobileCodes);
                    } else if (ActiveTab === 'tablet') {
                        $('#vha-scj-shipp-postal-code-tablet').val(addrr);
                        let visibleMobileCodes = getVisibleProductCodes();
                        callStockCheckWorkflow(visibleMobileCodes);
                    } else if (ActiveTab === 'Wearble') {
                        $('#vha-scj-shipp-postal-code-Wearble').val(addrr);
                        let visibleMobileCodes = getVisibleProductCodes();
                        callStockCheckWorkflow(visibleMobileCodes);
                        $('.vha-delivery-div').removeClass("displaynone"); /*sowmya-6344*/
                    } else if (ActiveTab === 'accessory') {
                        $('#vha-scj-shipp-postal-code-accessory').val(addrr);
                        let visibleMobileCodes = getVisibleProductCodes();
                        callStockCheckWorkflow(visibleMobileCodes);
                    } else {
                        // no tab
                    }

                });
                //check store popup -same as coverage
                $("#vha-scj-check-str-popup-coverage").on("change", function () {
                    if (!$(this).is(":checked"))
                        return;
                    let addrr = $('#mobilecoveragecheckaddressId').text().split(',').at(-1).trim();
                    if (addrr === '')
                        return;
                    $('.vha-scj-check-str-popup-input').val(addrr);
                    checkstocktable(ccLatitude,ccLongitude);
                });
                //search postal code
                $(".vha-scj-shipp-postal-code").on("input", function () {
                    if ($(this).data("ui-autocomplete"))
                        return;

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
                            let visibleMobileCodes = getVisibleProductCodes();
                            callStockCheckWorkflow(visibleMobileCodes);
                        },
                    });
                });
                // check store stock
                $(".vha-scj-check-str-popup-input").on("input", function () {
                    if ($(this).data("ui-autocomplete"))
                        return;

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
                                    let longitude = props["Longitude"] || ""; //Marvin: Added for CM-6229
                                    let latitude = props["Latitude"] || ""; //Marvin: Added for CM-6229

                                    let label = `${suburb}, ${postcode}, ${state}`;
                                    suggestions.push({
                                        label: label,
                                        value: label,
                                        latitude: latitude,
                                        longitude: longitude,
                                        type: "Checkstorestock",
                                    });
                                });

                                response(suggestions);
                            } catch (e) {

                                //alert unbale to search
                            }
                        },
                        select: function (event, ui) {
                            console.log("Selected:", ui.item);
                            checkstocktable(ui.item.latitude, ui.item.longitude);
                        },
                    });
                });
                $('.vha-scj-carousel').on('click', '.vha-scj-quantity-plus', function () {

                    const $card = $(this).closest('.vha-scj-card');
                    const dataId = $card.closest('.carosuel-main').data('id');
                    const $input = $card.find('.qty-input');
                    let currentVal = parseInt($input.val(), 10);

                    if (dataId === 'accessory') {
                        if (!isNaN(currentVal) && currentVal < 10 && currentRLI[0].AccItem.length < 10) {
                            const newVal = currentVal + 1;
                            $input.val(newVal);
                            //const productId = $card.data('product-id');

                        } else {
                            // alert('Please select less Accessories');
                            $(`.vha-scj-accessory-tab .current-plan-warning-box`).removeClass("displaynone");
                            $(`.vha-scj-accessory-tab .current-plan-warning-box .warning-text`).text("Please select less Accessories and refer the customer to a store to purchase any additional accessories outright.");
                            return false;
                        }
                        const productcode = $card.find(".vha-scj-product-code").text().trim();
                        const matchedDevice = Accessoriesdata.find((device) => device.propArray["Product Code"] === productcode);
                        const props = matchedDevice.propArray;
                        if (matchedDevice) {
                            let matchedDeviceObj = {
                                Action: "Add",
                                Type: "Accessory",
                                ProdIntegrationId: "",
                                Accessory__Code: props['Product Code'],
                                Accessory__Name: props['Device Name'],
                                Accessory__RRP__Exc__GST: props['RRP Exc GST'],
                                Accessory__RRP__Inc__GST: props['RRP'],
                                Category: props['Category'],
                                Prepayment__Amount: ""
                            };
                            if (currentRLI[0].AccItem.length < 10) {
                                currentRLI[0].AccItem.push(matchedDeviceObj);
                                $('.vha-ssj-items-num').text(currentRLI[0].AccItem.length);
                            }

                        }
                    }
                    if (dataId === 'Wearble') {
                        if (!isNaN(currentVal) && currentVal < 5 && currentRLI[0].SecondaryItem.length < 5) {
                            const newVal = currentVal + 1;
                            $input.val(newVal);
                            //const productId = $card.data('product-id');

                        } else {
                            // alert('Already Added maximun Quantity 5 - Wearbles');
                            $(`.vha-scj-wearbles-tab .current-plan-warning-box`).removeClass("displaynone");
                            $(`.vha-scj-wearbles-tab .current-plan-warning-box .warning-text`).text("Maximum of 5 wearables only allowed. Please select less wearables.");
                            return false;
                        }
                        const modelName = $card.find(".vha-scj-model").text().trim();
                        const selectedColor = $card.find(".vha-scj-colour-select").val();
                        const bandsize = $card.find(".vha-scj-band-size-select").val();
                        const band = $card.find(".vha-scj-band-select").val();
                        const casesize = $card.find(".vha-scj-case-size-select").val();
                        const paymentTerm = $card.find(".vha-scj-payment-tr-select").val();
                        //Marvin: /Marvin: Added Prepayment__Amount for CM-5195
                        const monthlyPrice = $card.find(".device-monthly-price").text();
                        const matchedDevice = Wearablesdata.find((device) => device.name === modelName);
                        if (matchedDevice) {
                            const matchedVariant = matchedDevice.variants.find((variant) => variant['VHA SMS Colour'] === selectedColor && variant['VHA Band'] === band && variant['VHA Band Size'] === bandsize && variant['VHA Case Size'] === casesize);
                            if (matchedVariant) {
                                let matchedDeviceObj = {
                                    Type: "SecondaryDevice",
                                    Action: "Add",
                                    Item__Name: matchedVariant['VHA Product Name'],
                                    ProdIntegrationId: "",
                                    Wearble__Code: matchedVariant['Product Code'],
                                    Term: paymentTerm,
                                    RRP__Inc__GST: matchedVariant['VHA RRP Inc GST'],
                                    BandSize: matchedVariant['VHA Band Size'],
                                    Band: matchedVariant['VHA Band'],
                                    CaseSize: matchedVariant['VHA Case Size'],
                                    Color: matchedVariant['VHA SMS Colour'],
                                    Additional__Info: "",
                                    Category: matchedVariant['VHA Category'],
                                    Insurance: "",
                                    InsPri: "",
                                    Monthly__Repayment: monthlyPrice
                                };
                                if (currentRLI[0].SecondaryItem.length < 5)
                                    currentRLI[0].SecondaryItem.push(matchedDeviceObj);
                            }

                        }
                    }
                });
                $('.vha-scj-carousel').on('click', '.vha-scj-quantity-minus', function () {

                    const $card = $(this).closest('.vha-scj-card');
                    const dataId = $card.closest('.carosuel-main').data('id');
                    const $input = $card.find('.qty-input');
                    let currentVal = parseInt($input.val(), 10);

                    if (!isNaN(currentVal) && currentVal > 1) {
                        const newVal = currentVal - 1;
                        $input.val(newVal);
                        $(`.vha-scj-accessory-tab .current-plan-warning-box`).addClass("displaynone");
                        $(`.vha-scj-wearbles-tab .current-plan-warning-box`).addClass("displaynone");
                        //const productId = $card.data('product-id');

                    }

                    if (currentVal === 1) {
                        const $btn = $card.find('.vha-scj-select-btn'); /*sowmya-6302*/
						const PLUS_ICON_HTML = `
								<span class="vha-selectbtn-accessory">
								<img src="images/custom/Plus.svg" id="accessory-select-plus-icon">
								</span>`;  /*sowmya*/
                        $card.find(".vha-scj-quantity").addClass('displaynone');
                        $card.find('.qty-input').val('1'); /*sowmya-6302*/
                        $card.removeClass('selected-card'); /*sowmya-6302*/
                        $btn.removeClass('selected-card-btn').html('Select ' + PLUS_ICON_HTML).attr('aria-pressed', 'false'); /*sowmya-6302*/
                        // $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                        // $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                        // $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                    }

                    if (dataId === 'accessory') {
                        const productcode = $card.find(".vha-scj-product-code").text().trim();
                        //const matchedDevice = Accessoriesdata.find((device) => device.propArray["Product Code"] === productcode);

                        let data = currentRLI[0].AccItem;
                        const index = data.findIndex(p => p["Accessory__Code"] === productcode);
                        if (index !== -1) {
                            data.splice(index, 1);
                            $('.vha-ssj-items-num').text(currentRLI[0].AccItem.length);
                        }

                    }
                    if (dataId === 'Wearble') {
                        let productcode;
                        const modelName = $card.find(".vha-scj-model").text().trim();
                        const selectedColor = $card.find(".vha-scj-colour-select").val();
                        const bandsize = $card.find(".vha-scj-band-size-select").val();
                        const band = $card.find(".vha-scj-band-select").val();
                        const casesize = $card.find(".vha-scj-case-size-select").val();
                        const paymentTerm = $card.find(".vha-scj-payment-tr-select").val();
                        const matchedDevice = Wearablesdata.find((device) => device.name === modelName);
                        if (matchedDevice) {
                            const matchedVariant = matchedDevice.variants.find((variant) => variant['VHA SMS Colour'] === selectedColor && variant['VHA Band'] === band && variant['VHA Band Size'] === bandsize && variant['VHA Case Size'] === casesize);
                            if (matchedVariant) {
                                productcode = matchedVariant['Product Code'];
                            }
                        }
                        let data = currentRLI[0].SecondaryItem;
                        const index = data.findIndex(p => p["Wearble__Code"] === productcode);
                        if (index !== -1) {
                            data.splice(index, 1);
                        }

                    }
                });
                //plans Pagination dhana
                $(".carousel-nav-prev").click(function () {
                    if (currPage > 0) {
                        currPage--;
                        const device = $(this).closest(".availableplansheadingcontainer1").data("device");
                        showPage(currPage, device);
                    }
                });

                $(".carousel-nav-next").click(function () {
                    totalItems = filterPlans.length;
                    totalPages = Math.ceil(totalItems / itemsPerPage);
                    if (currPage < totalPages - 1) {
                        currPage++;
                        const device = $(this).closest(".availableplansheadingcontainer1").data("device");
                        showPage(currPage, device);
                    }
                });
                //Clear selection
                $(".vha-scj-step3-clear-selectn").on('click', function () {
                    //reset tiles
                    ResetDeviceTiles();

                    //reset plansTiles
                    resetPlansTiles();

                    let Temp_scJson = JSON.parse(JSON.stringify(OriginalJSON()));
                    currentRLI = [];
                    currentRLI.push(Temp_scJson.QuoteHeader.RootItem[0]);
                    currentRLI[0].Id = 'QLI-' + (scJson.QuoteHeader.RootItem.length + 1);
                    currentRLI[0].SrvType = "New Service";

                });

                // select by proposition
                $(".availableplansheadingcontainer1 #Selectbypropositionmenu").on('change', function () {
                    const selectedProp = $(this).val();
                    const device = $(this).closest(".availableplansheadingcontainer1").data("device");
                    filterByProposition(selectedProp, device);
                });

                // dhana:select button functionality in plans
                $(".plancontainer").on("click", ".vha-scj-select-plan", function () {

							const $card = $(this).closest(".availableplansdetailContainers");
							const planCode = $card.data("plan-code");
							const dataDevice = $(this).closest('.availableplansheadingcontainer1').data('device');
							let checkscJson = scJson.QuoteHeader.RootItem || [];
							let hasUpdatingCart = checkscJson.some(item => item.CartStatus === "UpdateinProgress");
							let checkexstscJson = scJson.QuoteHeader.ExistingServices[0] || [];
							let hasExstUpdatingCart = checkexstscJson.some(item => item.CurrentCartStatus === "UpdateinProgress");
							let matchedPlanCode; let tempPlan; let proposition; let propSamId;
							if (dataDevice === "mobile" || dataDevice === "tablet") {
								//Unselect logic for mobile and tablet plan - CM-6297
								// Resolve tab container (mobile/tablet) early
								const $tab = $(`.availableplansheadingcontainer1[data-device="${dataDevice}"]`);
								if (!$tab || $tab.length === 0) return;
								const $countInput = $card.find('.planCount');
								let count = parseInt($countInput.val(), 10) || 0;

								// Detect toggle-off (clicked card is the same as the locked plan code and visually selected)
								const isToggleOff =
									lockedPlanCode &&
									lockedPlanCode === planCode &&
									$card.hasClass("selected-card-plan");

								if (isToggleOff) {
									// UNSELECT FLOW
									if (count > 1) {
										let index = currentRLI.findIndex((rli) => rli.PlanItem && rli.PlanItem.Code === planCode);
										if (index !== -1) {
											selectedPlans.splice(1);
											currentRLI.splice(1); //remove all currentrlin nodes apart from currentrli[0]
											currentRLI[0].PlanItem = {};
											currentRLI[0].Proposition = "";
											currentRLI[0].PropSAMId = "";
											currentRLI[0].SrvType = "";
										}
									}
									else {
										if (currentRLI.length === 1) {
											currentRLI[0].PlanItem = {};
											currentRLI[0].Proposition = "";
											currentRLI[0].PropSAMId = "";
											selectedPlans = [];
											currentRLI[0].SrvType = "";
										}
									}

									lockedPlanCode = null;

									// UI RESET (tab + clicked card)
									$tab.find(`.availableplansdetailContainers`)
										.removeClass("selected-card-plan")
										.find('.mbPlanCounter')
										.addClass('displaynone')
										.find('.planCount').val(0); // consider 0 for true unselect

									$tab.find(`.vha-scj-select-plan`).text("Select").removeClass("selected-card-plan-btn");

									if ($card && $card.length) {
										$card.removeClass("selected-card-plan");
										$card.find('.vha-scj-select-plan')
											.text("Select")
											.removeClass("selected-card-plan-btn")
											.attr('aria-pressed', 'false');

										$card.find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0);
									}

									// checkQliNum();

									return;
								}


								if (dataDevice === "mobile") {
									// 	if((currentRLI[0].DeviceItem && currentRLI[0].DeviceItem.length > 0)){ //dhana commented
									// 		filterPlans = [...filterDevicePlans];
									// 	}
									// else{
									filterPlans = [...jsonplans];
									// }
								}
								if (dataDevice === "tablet") {
									// if((currentRLI[0].TabletItem && currentRLI[0].TabletItem.length > 0)){  //dhana commented
									// 	filterPlans = [...filterDevicePlans];
									// }
									// else{
									filterPlans = [...jsonTabletMbbPlans];
									// }
								}
								matchedPlanCode = filterPlans.filter((data) => data.propArray.Plan_Code === planCode);
								tempPlan = createPlanObj(matchedPlanCode[0].propArray);
								proposition = matchedPlanCode[0].propArray.Proposition_Name;
								propSamId = matchedPlanCode[0].propArray.Proposition_Sam_Id;
							}

                    //fixedplans
                    if (dataDevice === "fixedplans") {
                        const $tab = $(`.availableplansheadingcontainer1[data-device="fixedplans"]`);
                        if (!$tab || $tab.length === 0)
                            return;
                        const $countInput = $card.find('.planCount');
                        let count = parseInt($countInput.val(), 10) || 0;

                        const isToggleOff = lockedPlanCode && lockedPlanCode === planCode;

                        if (isToggleOff) {
                            // UNSELECT FLOW
                            if (count > 1) {
                                let index = currentRLI.findIndex((rli) => rli.FixedPlanItem && rli.FixedPlanItem.Code === planCode);
                                if (index !== -1) {
                                    selectedPlans.splice(1);
                                    currentRLI.splice(1); //remove all currentrlin nodes apart from currentrli[0]
                                    currentRLI[0].FixedPlanItem = {};
                                    currentRLI[0].FixedProposition = "";
                                    currentRLI[0].FixedPropSAMId = "";
                                    currentRLI[0].SrvType = "";
                                }
                            } else {
                                if (currentRLI.length === 1) {
                                    currentRLI[0].FixedPlanItem = {};
                                    currentRLI[0].FixedProposition = "";
                                    currentRLI[0].FixedPropSAMId = "";
                                    selectedPlans = [];
                                    currentRLI[0].SrvType = "";
                                }
                            }

                            lockedPlanCode = null;

                                // UI RESET (tab + clicked card)
                                $tab.find(`.availableplansdetailContainers`)
                                    .removeClass("selected-card-plan");
                                    // .find('.mbPlanCounter')
                                    // .addClass('displaynone')
                                    // .find('.planCount').val(0); // consider 0 for true unselect

                            $tab.find(`.vha-scj-select-plan`).text("Select").removeClass("selected-card-plan-btn");

                            if ($card && $card.length) {
                                $card.removeClass("selected-card-plan");
                                $card.find('.vha-scj-select-plan')
                                .text("Select")
                                .removeClass("selected-card-plan-btn")
                                .attr('aria-pressed', 'false');

                                    // $card.find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0);
                                }

                            // checkQliNum();

                            return;
                        } else {
                            // SELECT FLOW
                            const matched = jsonFixedPlans.find(item => item?.propArray?.sPlanCode === planCode);
                            if (!matched)
                                return;

                            const tempPlan = createPlanObj(matched.propArray);
                            const proposition = matched.propArray.sPropoName;
                            const propSamId = matched.propArray.sPropoId;

                            let index = currentRLI.findIndex(rli =>
                                    rli?.FixedPlanItem?.sPlanCode === lockedPlanCode ||
                                    rli?.FixedPlanItem?.sPlanCode === planCode);

                            if (index === -1 && currentRLI.length > 0) {
                                index = 0;
                            }

                            const payload = {
                                FixedPlanItem: tempPlan,
                                FixedProposition: proposition,
                                FixedPropSAMId: propSamId,
                                SrvType: "New Service",
                            };

                            if (index !== -1) {
                                currentRLI[index] = {
                                    ...currentRLI[index],
                                    ...payload,
                                };
                            } else {
                                const TempScJson = JSON.parse(JSON.stringify(OriginalJSON()));
                                const newRLI = {
                                    ...TempScJson.QuoteHeader.RootItem[0],
                                    ...payload
                                };
                                currentRLI.push(newRLI);
                                checkQliNum();
                            }

                            lockedPlanCode = planCode;

                                // UI visuals for select
                                $tab.find(`.availableplansdetailContainers`)
                                    .removeClass("selected-card-plan");
                                    // .find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(1);

                            $tab.find(`.vha-scj-select-plan`).text("Select").removeClass("selected-card-plan-btn");

                            if ($card && $card.length) {
                                $card.addClass("selected-card-plan");
                                $card.find('.vha-scj-select-plan')
                                .text("Selected")
                                .addClass("selected-card-plan-btn");
                                // .attr('aria-pressed', 'true');

                                // $card.find('.mbPlanCounter')
                                // .removeClass('displaynone')
                                // .find('.planCount').val(1);
                            }
                        }
                    }
                    if (dataDevice === "mobile" || dataDevice === "tablet") {
                        if ((!hasUpdatingCart) || (!hasExstUpdatingCart)) {
                            if (lockedPlanCode === planCode) {
                                if (!canAddMorePlans()) {
                                    // alert("You can select upto 10 plans only.");
                                    if (dataDevice === "mobile" || dataDevice === "tablet") {
                                        $(`.availableplansheadingcontainer1[data-device="${dataDevice}"] .current-plan-warning-box`).removeClass("displaynone");
                                        // $(`.availableplansheadingcontainer1[data-device="${dataDevice}"] .current-plan-warning-box .warning-icon`).addClass("displaynone");
                                        $(`.availableplansheadingcontainer1[data-device="${dataDevice}"] .current-plan-warning-box .warning-text`).text("Adding more than a 10 plans is not allowed.");
                                        return false;
                                    }
                                }
                            }

                            $(`.availableplansheadingcontainer1[data-device="mobile"] .current-plan-warning-box`).addClass("displaynone");
                            $(`.availableplansheadingcontainer1[data-device="tablet"] .current-plan-warning-box`).addClass("displaynone");
                            // reset selected plans and currentrli
                            selectedPlans = [];
                            let Temp_scJson = JSON.parse(JSON.stringify(OriginalJSON()));
                            if (currentRLI.length === 1) {
                                currentRLI[0].PlanItem = {};
                                currentRLI[0].Proposition = "";
                                currentRLI[0].PropSAMId = "";
                                currentRLI[0].SrvType = "";
                            }
                            if (currentRLI.length === 0) {
                                currentRLI = [];
                                currentRLI.push(Temp_scJson.QuoteHeader.RootItem[0]);
                                currentRLI[0].SrvType = "New Service";
                            }

                            checkQliNum();

                            $(`.availableplans .availableplansdetailContainers`).removeClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0);
                            $(`.availableplans .vha-scj-select-plan`).text("Select").removeClass("selected-card-plan-btn");

                            selectedPlans = selectedPlans.filter(p => p.planCode !== lockedPlanCode);
                            if (!matchedPlanCode)
                                return;

                            $card.addClass("selected-card-plan");
                            $card.find('.mbPlanCounter').removeClass('displaynone').find('.planCount').val(1); //dhana 2412
                            $(this).text("Selected").addClass("selected-card-plan-btn");

                            if (currentRLI[0].mobilePlanfirst === 'Y') {
                                currentRLI[0].DeviceItem = [];
                            }
                            if ((currentRLI[0].DeviceItem && currentRLI[0].DeviceItem.length > 0) || (currentRLI[0].TabletItem && currentRLI[0].TabletItem.length > 0)) {
                                // $card.find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0); //dhana commented
                                if (currentRLI[0].mobilefirst === 'Y') {
                                    currentRLI[0].mobilePlanfirst = 'N';
                                }
                                if (currentRLI[0].mobilefirst === 'N') {
                                    currentRLI[0].mobilePlanfirst = 'Y';
                                    // getDeviceData(planCode);  //dhana commented
                                    if (dataDevice === "tablet") { //Marvin: Added for CM-6197
                                        filteredTablets = Tabletdata; /*sowmya-6340*/
                                    } else {
                                        filteredDevices = DevicesGrouped; /*sowmya-6340*/
                                    }
                                    $('.scj-filtermobiles').prop('checked', true);
                                    //$('.scj-filtermobiles[value="Apple"]').prop("checked", true);
                                    //CreateDeviceTiles(filteredDevices, "mobile");
                                    MobilecurrentIndex = 0;
                                    updateCarousel(ActiveTab, MobilecurrentIndex);
                                }
                            } else {
                                if ((hasUpdatingCart) || (hasExstUpdatingCart)) {
                                    $card.find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0);

                                } else {
                                    $card.find('.mbPlanCounter').removeClass('displaynone').find('.planCount').val(1);
                                    if (currentRLI[0].mobilefirst === 'Y') {
                                        currentRLI[0].mobilePlanfirst = 'N';
                                    }
                                    if (currentRLI[0].mobilefirst === 'N') {
                                        currentRLI[0].mobilePlanfirst = 'Y';
                                        // getDeviceData(planCode); //dhana commented
                                        if (dataDevice === "tablet") { //Marvin: Added for CM-6197
                                            filteredTablets = Tabletdata; /*sowmya-6340*/
                                        } else {
                                            filteredDevices = DevicesGrouped; /*sowmya-6340*/
                                        }
                                        $('.scj-filtermobiles').prop('checked', true);
                                        //$('.scj-filtermobiles[value="Apple"]').prop("checked", true);
                                        //CreateDeviceTiles(filteredDevices, "mobile");
                                        MobilecurrentIndex = 0;
                                        updateCarousel(ActiveTab, MobilecurrentIndex);

                                    }
                                }
                            }
                            checkQliNum();

                            //Save Selection
                            selectedPlans.push(tempPlan);
                            currentRLI[0].PlanItem = tempPlan;
                            currentRLI[0].Proposition = proposition;
                            currentRLI[0].PropSAMId = propSamId;
                            currentRLI[0].SrvType = "New Service";
                            lockedPlanCode = planCode;

                            //Update UI
                            $card.addClass("selected-card-plan");
                            $(this).text("Selected").addClass("selected-card-plan-btn");

                            //  if(currentRLI[0].DeviceItem && currentRLI[0].DeviceItem.length > 0){ //dhana commented
                            // $card.find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0);
                            //  }
                        } else {
                            $(`.availableplans .availableplansdetailContainers`).removeClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0);
                            $(`.availableplans .vha-scj-select-plan`).text("Select").removeClass("selected-card-plan-btn");
                            $card.addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                            $(this).text("Selected").addClass("selected-card-plan-btn");
                            currentRLI[0].PlanItem = {};
                            currentRLI[0].Proposition = "";
                            currentRLI[0].PropSAMId = "";
                            currentRLI[0].PlanItem = tempPlan;
                            currentRLI[0].Proposition = proposition;
                            currentRLI[0].PropSAMId = propSamId;
                        }
                    }
                });

                // Plus Counter
                $('.plancontainer').on('click', '.mbPlanCounter .plus', function () {

                    const $card = $(this).closest(".availableplansdetailContainers");
                    const planCode = $card.data("plan-code");
                    const dataDevice = $(this).closest('.availableplansheadingcontainer1').data('device');
                    let matchedPlanCode;
                    let tempPlan;
                    let proposition;
                    let propSamId;

                    if (!canAddMorePlans()) {
                        // alert("You can select upto 10 plans only.");
                        if (dataDevice === "mobile" || dataDevice === "tablet" || dataDevice === "fixedplans") {
                            $(`.availableplansheadingcontainer1[data-device="${dataDevice}"] .current-plan-warning-box`).removeClass("displaynone");
                            // $(`.availableplansheadingcontainer1[data-device="${dataDevice}"] .current-plan-warning-box .warning-icon`).addClass("displaynone");
                            $(`.availableplansheadingcontainer1[data-device="${dataDevice}"] .current-plan-warning-box .warning-text`).text("Adding more than a 10 plans is not allowed.");
                            return false;
                        }
                    }

                    // Match Plan Data
                    if (dataDevice === "mobile" || dataDevice === "tablet") {
                        matchedPlanCode = filterPlans.filter((data) => data.propArray?.Plan_Code === planCode);
                        if (!matchedPlanCode)
                            return;
                        tempPlan = createPlanObj(matchedPlanCode[0]?.propArray);
                        proposition = matchedPlanCode[0].propArray?.Proposition_Name;
                        propSamId = matchedPlanCode[0].propArray?.Proposition_Sam_Id;
                    }
                    // if (dataDevice === "fixedplans") {
                    //     matchedPlanCode = filterPlans.filter((data) => data.propArray?.sPlanCode === planCode);
                    //     if (!matchedPlanCode)
                    //         return;
                    //     tempPlan = createPlanObj(matchedPlanCode[0]?.propArray);
                    //     proposition = matchedPlanCode[0]?.propArray.sPropoName;
                    //     propSamId = matchedPlanCode[0]?.propArray.sPropoId;
                    // }
                    const $countInput = $card.find('.planCount');
                    let count = parseInt($countInput.val(), 10) || 0;
                    count++;
                    $countInput.val(count);
                    selectedPlans.push(tempPlan);
                    let TempScJson = JSON.parse(JSON.stringify(OriginalJSON()));
                    let newRLI = TempScJson.QuoteHeader.RootItem[0];
                    TempScJson.QuoteHeader.RootItem = [];
                    // newRLI.Id = "QLI-" + (currentRLI.length + 1);
                    if (dataDevice === "mobile" || dataDevice === "tablet") {
                        newRLI.PlanItem = tempPlan;
                        newRLI.Proposition = proposition;
                        newRLI.PropSAMId = propSamId;
                    }
                    // if (dataDevice === "fixedplans") {
                    //     newRLI.FixedPlanItem = tempPlan;
                    //     newRLI.FixedProposition = proposition;
                    //     newRLI.FixedPropSAMId = propSamId;
                    // }

                    newRLI.SrvType = "New Service";
                    currentRLI.push(newRLI);
                    checkQliNum();
                });

                //Minus Counter
                $('.plancontainer').on('click', '.mbPlanCounter .minus', function () {

                    const $card = $(this).closest(".availableplansdetailContainers");
                    const planCode = $card.data("plan-code");
                    const $countInput = $card.find('.planCount');
                    let count = parseInt($countInput.val(), 10) || 0;
                    const dataDevice = $(this).closest('.availableplansheadingcontainer1').data('device');
                    let index;

                    if (canAddMorePlans) {
                        $(`.availableplansheadingcontainer1[data-device="${dataDevice}"] .current-plan-warning-box`).addClass("displaynone");
                        // $(`.availableplansheadingcontainer1[data-device="${dataDevice}"] .current-plan-warning-box .warning-icon`).removeClass("displaynone");
                    }
                    if (count > 1) {
                        count--;
                        $countInput.val(count);
                        if (dataDevice === "mobile" || dataDevice === "tablet") {
                            index = currentRLI.findIndex((rli) => rli.PlanItem && rli.PlanItem.Code === planCode);
                        }
                        // if (dataDevice === "fixedplans") {
                        //     index = currentRLI.findIndex((rli) => rli.FixedPlanItem && rli.FixedPlanItem.Code === planCode);
                        // }
                        if (index !== -1) {
                            selectedPlans.splice(index, 1);
                            currentRLI.splice(index, 1);
                        }
                    } else {
                        if (currentRLI.length === 1) {
                            if (dataDevice === "mobile" || dataDevice === "tablet") {
                                currentRLI[0].PlanItem = {};
                                currentRLI[0].Proposition = "";
                                currentRLI[0].PropSAMId = "";
                            }
                            // if (dataDevice === "fixedplans") {
                            //     currentRLI[0].FixedPlanItem = {};
                            //     currentRLI[0].FixedProposition = "";
                            //     currentRLI[0].FixedPropSAMId = "";
                            // }
                            selectedPlans = [];
                            currentRLI[0].SrvType = "";
                        }

                        $countInput.val(0);
                        $card.find('.mbPlanCounter').addClass('displaynone');
                        $card.removeClass('selected-card-plan');
                        $card.find('.vha-scj-select-plan').text('Select').removeClass('selected-card-plan-btn');
                    }
                    checkQliNum();
                });

                $(".show-current-plan-toggle").on('change', function () {
                    $(`.availableplansheadingcontainer1[data-device="mobile"] .plans-info`).removeClass('ssj-one-column ssj-two-column');
                    $(`.availableplansheadingcontainer1[data-device="tablet"] .plans-info`).removeClass('ssj-one-column ssj-two-column');
const planContainer = $(".availableplansheadingcontainer1 .plancontainer");					
const device = planContainer.closest(".availableplansheadingcontainer1").data("device");
                    if ($(this).is(":checked")) {
                        // alert("checkeddd..");
planContainer.addClass("toggle-on");
        itemsPerPage = 2; //  Show 2 cards per page
                        $(`.availableplansheadingcontainer1 .availableplans .plancontainer`).addClass("vha-availplans-width");

                        $(`.availableplansheadingcontainer1 .current-plancontainer`).removeClass("displaynone");
                        renderCurrentPlan();
                        $(`.availableplansheadingcontainer1 .plans-info .current-plancontainer .current-plan-details-container`).addClass("vha-current-plan");
                        // if (filteredExistingServices.OutOfMarket === "Y") {
                        if (filteredExistingServices.SiebelProdType === "Voice") {
                            $(`.availableplansheadingcontainer1[data-device="mobile"] .plans-info`).addClass('ssj-two-column');
                            if (filteredExistingServices.OutOfMarket === "Y") {
                                $(`.availableplansheadingcontainer1[data-device="mobile"] .current-plancontainer .stockStatus`).removeClass("displaynone");
                            }
                        }
                        if (filteredExistingServices.SiebelProdType === "MBB") {
                            $(`.availableplansheadingcontainer1[data-device="tablet"] .plans-info`).addClass('ssj-two-column');
                            if (filteredExistingServices.OutOfMarket === "Y") {
                                $(`.availableplansheadingcontainer1[data-device="tablet"] .current-plancontainer .stockStatus`).removeClass("displaynone");
                            }
                        }
                        // }
                        $(".plans-info .current-plancontainer").show();
                        // <span class="vha-msg-itm">You are editing `</span>
                    } else {
                        $(`.availableplansheadingcontainer1 .availableplans .plancontainer`).removeClass("vha-availplans-width");
                        $(`.availableplansheadingcontainer1 .plans-info .current-plancontainer .current-plan-details-container`).removeClass("vha-current-plan");
                        $(`.availableplansheadingcontainer1[data-device="mobile"] .plans-info`).addClass('ssj-one-column');
                        $(`.availableplansheadingcontainer1[data-device="tablet"] .plans-info`).addClass('ssj-one-column');
                        $(`.availableplansheadingcontainer1 .current-plancontainer`).addClass("displaynone");
                        $(".plans-info .current-plancontainer").hide();
planContainer.removeClass("toggle-on");
        itemsPerPage = 3; //  back to 3 cards per page
                    }
currPage = 0; // Reset to first page
    showPage(currPage, device); //  pagination refresh
                });
                function renderCurrentPlan() {
                    const $container = $(`.availableplansheadingcontainer1 .current-plancontainer`);
                    $container.empty();
                    let combinedDate = "";
                    let details = filteredExistingServices.ListOfRatePlan.RatePlan;
                    let startDate = details["Start Date"];
                    let endDate = details["End Date"];
                    let GSTIncluded = details.GSTIncluded;
                    if (startDate != undefined && endDate != undefined) {
                        combinedDate = formatDateRange(startDate, endDate);
                        $container.find(`.current-plan-details-container .date`).removeClass("displaynone");
                    }
                    if (GSTIncluded = " ") {
                        GSTIncluded = "00.00";
                    }
                    $container.find(`.current-plan-details-container .date`).addClass("displaynone");
                    if (details && Object.keys(details).length > 0) {
                        let html = `<div class = "current-plan-details-container">
			<div class="current-plandetails-wrapper">
			<div class="plandetailsitemsmain">
			<div class="currentPlan">Current plan</div>
			<div class="stockStatus displaynone">
			<img src="images/custom/vha-scj-warningIcon_10_10.svg"/>
			<span class=" planStock ParagraphBody2">Out of market</span>
			</div>
			<div class="  propositionName ParagraphBody2">${filteredExistingServices.Proposition}</div>
			<div class="  planName ParagraphBody2Strong">${details.Name}</div>
			<div class=" monthOfferValue ParagraphBody2 ">
			<span id="permonthoffervalue">$${GSTIncluded}<span>/mo<span></span>
			</div>
			 <div>
			<div class="  plandetailsitemsrow details vha-contract-type row">
			<div class=" ParagraphBody2Strong contracttype col label">Contract</div>
			<div id="nationalcalls " class=" date  value  ParagraphBody2 col value">${combinedDate}</div>
			</div>
			<div class=" plandetailsitemsrow details vha-data row">
			<div class=" ParagraphBody2Strong col label">Data</div>
			<div id="data " class="value  ParagraphBody2 col value">${details.Data}</div>
			</div>
			<div class=" plandetailsitemsrow details vha-national-calls row">
			<div class=" ParagraphBody2Strong col label">National calls</div>
			<div id="nationalcalls " class="value  ParagraphBody2 col value">${details["National calls"]}</div>
			</div>
			<div class=" plandetailsitemsrow details vha-national-calls row">
			<div class=" ParagraphBody2Strong col label">National SMS</div>
			<div id="nationalsms" class="value  ParagraphBody2 col value">${details["National SMS"]}</div>
			</div>
			<div class=" plandetailsitemsrow details vha-zone row">
			<div class=" ParagraphBody2Strong col label">IDD Zone 1</div>
			<div id="idzone1" class="value ParagraphBody2 col value">${details["IDD Zone 1"]}</div>
			</div>
			<div class=" plandetailsitemsrow details vha-zone row">
			<div class=" ParagraphBody2Strong col label">IDD Zone 2</div>
			<div id="idzone2" class="value ParagraphBody2 col value">${details["IDD Zone 2"]}</div>
			</div> </div>
			</div>
			</div>
			</div>`;
                        $(".current-plancontainer").html(html);
                    } else {
                        // alert("No current plan available");
                        $(".show-current-plan-toggle").prop("checked", false);
                        $(".current-plancontainer").hide();
                    }
                }

                $("#manualaddresscheckbox, #manualaddresscheckboxfx").on('click', function () { // added by Vinay Kumar
                    if ($(this).is(':checked')) {
                        SiebelApp.S_App.GetActiveView().GetApplet("VF SSJ Coverage Check List Applet").InvokeMethod("NewQuery");
                        setTimeout(function () {
                            $('td[aria-roledescription="Coverage Type"] span.siebui-icon-pick').click();
                        }, 100);
                    }
                });
                //Configure Selected Svcs btn //Marvin
                $('.vha-scj-step3-cfg-slcd-serv').click(function () {
                    let sJsonMsg = JSON.stringify(scJson);
                    fnSaveJsonDomToDB(TheApplication().GetProfileAttr("SSJParentOrderId"), "JSON", sJsonMsg);
                    $("#loadingIcon").show();
                    /*if(SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Account Id")){
                    CreateLineItem("Existing","");
                    }
                    if (Array.isArray(scJson.QuoteHeader.RootItem)) {
                    if (scJson.QuoteHeader.RootItem.length > 0) {
                    CreateLineItem("NewService","");
                    }
                    }*/
                    CreateLineItem();

                    setTimeout(function () {
                        $("#loadingIcon").hide();
                        SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Order Entry Line Item List Applet").InvokeMethod("NewQuery");
                        SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Order Entry Line Item List Applet").InvokeMethod("ExecuteQuery");
                        let sCusEnable = document.querySelectorAll('option[value="customize"]');
                        for (let c = 0; c <= sCusEnable.length - 1; c++) {
                            sCusEnable[c].removeAttribute("disabled");
                        }
                        console.log("timeout");
                    }, 5000);
                });
                //Marvin Added for Save quote and exit
                $('.vha-scj-savexit-quote').click(function () {
                    let sJsonMsg = JSON.stringify(scJson);
                    fnSaveJsonDomToDB(TheApplication().GetProfileAttr("SSJParentOrderId"), "JSON", sJsonMsg);
                    fnExitSsjPage("Quote Order");
                });
                //Marvin Added for Exit in coverage check
                $('#vha-scj-step2-cancelButton').click(function () {
                    fnExitSsjPage("Quote Order");
                });

                /**Ganesh Quote summary PDF**/
                $('#vha-create-qt-btn').click(function () {
                    $('#vha-ssj-msg').addClass("displaynone"); // dhana : hiding cart updated banner
                    //Marvin: Added to create missing line before launching the Quote Summary
                    let countExist = 0;
                    let countNew = 0;
                    let totalLine = 0;
                    if (sMSPAvailable === "N") {
                        sMspButtonCheckPopup();
                    } else {

                        if (scJson.QuoteHeader.ExistingServices.length > 0) {
                            scJson.QuoteHeader.ExistingServices[0].forEach(function (exist) {
                                if (exist.update) {
                                    countExist = countExist + 1;
                                }
                            });
                        }
                        if (scJson.QuoteHeader.RootItem.length > 0) {
                            countNew = scJson.QuoteHeader.RootItem.length;
                        }
                        totalLine = countExist + countNew;
                        if (totalLine > SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Order Entry Line Item List Applet").GetNumRows()) {
                            $('.vha-scj-step3-cfg-slcd-serv').click();
                        }
                        //Marvin: End of change
						if(SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Asset Form Applet']){//added by vinay
							$('#s_'+SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Asset Form Applet'].GetFullId() + '_div').before(`<div class = "vha-scj-asset-border"><div>`);
						}
                        scJson.QuoteHeader.QuoteNumber = SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Parent Order Form Applet").GetBusComp().GetFieldValue("Order Number");
                        scJson.QuoteHeader.QuoteId = sQuoteId;
                        var doc = SiebelAppFacade.VHANSASalesCalcUpgradePDFPR.createPDF(scJson, '');
						var base64PDF = doc.output("datauristring").split(",")[1];
                        var ser = SiebelApp.S_App.GetService("VF BS Process Manager");
                        var Inputs = SiebelApp.S_App.NewPropertySet();
                        Inputs.SetProperty("Service Name", "VHA Sales Calculator BS");
                        Inputs.SetProperty("Method Name", "DeleteOrderEntryAttachment");
                        Inputs.SetProperty("Order Id", scJson.QuoteHeader.QuoteId);
                        var Output = ser.InvokeMethod("Run Process", Inputs);
                        insertPDF(base64PDF);

                        $('.vha-scj-email-quote').on("click", function () {
                            //Hari added
                            var email = $('[aria-label="Email address"]').val();
                            var emailvalid = "N";
                            var errmsgEmail = '<span class="inlineErrmsg"></span>'
                                //if ((scJson.QuoteHeader.CustomerType == "New" &&  email!="" && $("#vha-sc-Inquiry").prop("checked")) || ($("#vha-sc-MarketingInfo").prop("checked") && scJson.QuoteHeader.CustomerType == "Existing" &&  email!="" && $("#vha-sc-Inquiry").prop("checked"))) {
                                if (email != "" && $('[aria-label="Customer has consented to receive quote email"]').prop("checked")) {
                                    var regex = /^(?=.{1,64}$)([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
                                    if (regex.test(email)) {
                                        if (scJson.QuoteHeader.CustomerType == "New") {
                                            scJson.QuoteHeader.NewCustDtls.EmailAddress = email;
                                        } else {
                                            scJson.QuoteHeader.ExistingCustDtls.EmailAddress = email;
                                        }
                                        emailvalid = "Y";
                                    } else {
                                        var sc_message = 'Please enter valid Email Id';
                                        if ($('.inlineErrmsg').length < 1) {
                                            $('.SSJ-fields-container').append($(errmsgEmail).text(sc_message));
                                        } else {
                                            $('.inlineErrmsg').text(sc_message);
                                        }
                                        // alert("Please enter valid Email Id");
                                    }
                                    if (emailvalid === "Y") {
                                        $('.mailSuccess').remove();
                                        if (scJson.QuoteHeader.CustomerType == "New") {
                                            if (($("#vha-sc-MarketingInfo").prop("checked")))
                                                scJson.QuoteHeader.NewCustDtls.ReceiveMarketingInfo = "Y";
                                            else
                                                scJson.QuoteHeader.NewCustDtls.ReceiveMarketingInfo = "N";

                                            scJson.QuoteHeader.NewCustDtls.EmailAddress = email;

                                            if (($("#vha-sc-Inquiry").prop("checked")))
                                                scJson.QuoteHeader.NewCustDtls.Inquiry = "Y";
                                            else
                                                scJson.QuoteHeader.NewCustDtls.Inquiry = "N";
                                        } else {

                                            if (($("#vha-sc-MarketingInfo").prop("checked")))

                                                scJson.QuoteHeader.ExistingCustDtls.ReceiveMarketingInfo = "Y";
                                            else
                                                scJson.QuoteHeader.ExistingCustDtls.ReceiveMarketingInfo = "N";

                                            scJson.QuoteHeader.ExistingCustDtls.EmailAddress = email;

                                            if (($("#vha-sc-Inquiry").prop("checked")))
                                                scJson.QuoteHeader.ExistingCustDtls.Inquiry = "Y";
                                            else
                                                scJson.QuoteHeader.ExistingCustDtls.Inquiry = "N";
                                        }

                                        // var sEmailNotify = scJson.QuoteHeader.CustomerType == "New" ? scJson.QuoteHeader.NewCustDtls.EmailAddress : scJson.QuoteHeader.ExistingCustDtls.EmailAddress;
                                        // var sContName = scJson.QuoteHeader.CustomerType == "New" ? scJson.QuoteHeader.NewCustDtls.FirstName : scJson.QuoteHeader.ExistingCustDtls.CustomerName;
                                        var ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                                        var Inputs = SiebelApp.S_App.NewPropertySet();
                                        //Inputs.SetProperty("ProcessName", "VHA Send Quote NSA Email WF");
                                        Inputs.SetProperty("ProcessName", "VHA SSJ Send Quote Email WF");
                                        Inputs.SetProperty("Object Id", scJson.QuoteHeader.QuoteId);
                                        Inputs.SetProperty("QuoteNo", scJson.QuoteHeader.QuoteNumber); // TULASIY:07May2024::Created for QuoteNo Attachment Change
                                        Inputs.SetProperty("QuoteAttId", scJson.QuoteHeader.QuoteAttId);
                                        //Inputs.SetProperty("ContactName", sContName);
                                        Inputs.SetProperty("VHAEmailAdd", email);
                                        Inputs.SetProperty("SourceBusObj", "Order Entry (Sales)");
                                        var Output = ser.InvokeMethod("RunProcess", Inputs);
                                        // $("#TSNSAEmailNotification").addClass("vha-sc-SendEmailNote"); // Hari added
                                        //$("#TSNSAEmailNotification").html("Email is sent to " + sEmailNotify + " successfully");
                                        // $("#TSNSAEmailNotification").html("<span class='mailsent_check-mark'><span class='mail-check-mark'></span></span> <span class='ml-5'>Email is sent to</span> " + email + " successfully");
                                        $('.inlineErrmsg').remove();
                                        //$('.SSJ-fields-container').append("<span class='mailSuccess ml-5'>Email is sent to " + email + " successfully</span>");
                                        $('<div class="mailSuccess"><div><span class="CSGreen"></span><span class="email-text">Email sent successfully to ' + email + '.</span></div><span class="mailsent-close-icon">X</span></div>')
                                        .insertAfter('.SSJ-fields-container .siebui-applet-title');
                                    }
                                } else {
                                    var sc_message = (email === "") ? "Please enter the Email Id" : "Please select the 'Consent to receive quote email' flag";

                                    //$('.SSJ-fields-container').append($(errmsgEmail).text(sc_message));
                                    //alert(sc_message);
                                    $('.mailSuccess').remove();
                                    $('.mailsent_check').remove();
                                    $('.mailsent_check-mark').remove();
                                    if ($('.inlineErrmsg').length < 1) {
                                        $('.SSJ-fields-container').append($(errmsgEmail).text(sc_message));
                                    } else {
                                        $('.inlineErrmsg').text(sc_message);
                                    }
                                }
                        });
                        let custConsent = document.querySelector('input[type="checkbox"][aria-label="Customer has consented to receive quote email"]'); //Marvin: Added for CM-5926
                        custConsent.addEventListener('click', function () {
                            if (this.checked) {
                                $('.mailSuccess').remove();
                                $('.mailsent_check').remove();
                                $('.mailsent_check-mark').remove();
                                $('.inlineErrmsg').remove();
                            }
                        });
                        $('#vha-ssj-msg').addClass("displaynone"); // added VK for ST defect
                        $('#vha-ssj-warning').addClass("displaynone"); // added VK for ST defect


                    } //else
                });
                function insertPDF(base64PDF) {
                    var ajaxSetting = {
                        "async": true,
                        "crossDomain": true,
                        "url": apilovurl + "VHAOrderEntryAttachmentBS/Insert",
                        "method": "POST",
                        "headers": {
                            "content-type": "application/json",
                            "cache-control": "no-cache",
                            "postman-token": "5c1f0ef1-1226-5653-dba8-72a6c0e242c9"
                        },
                        "processData": false,
                        "data": '{"body":{"LOVLanguageMode":"LDC","SiebelMessageIn":{"IntObjectName":"VHAOrderEntryAttachmentIO","ListOfVHAOrderEntryAttachmentIO":{"Order Entry Attachment":{"Id":"Q123456","Order Id":"' + scJson.QuoteHeader.QuoteId + '","OrderFileExt":"pdf","OrderFileName":"' + scJson.QuoteHeader.QuoteNumber + '","Order Attachment Id":"' + base64PDF + '"}}}}}' // TULASIY:07May2024::Created for QuoteNo Attachment Change
                    };
                    $.ajax(ajaxSetting).done(function (response) {
                        //console.log(response);
                        scJson.QuoteHeader.QuoteAttId = response["SiebelMessageOut"]["Order Entry Attachment"].Id;
                        //console.log("PDF inserted successfully to Quote");
                    }).fail(function (response, textStatus) {
                        //console.log(response);
                        console.log("PDF insert Failed to Quote");
                    });
                    $('.vha-scj-siebelapplet7').show();
                    $('.vha-scj-siebelapplet5').show();
                    $('.vha-scj-siebelapplet9').show();
                    //$('.vha-scj-stp3-col1').hide();
                    $('.vha-scj-st3-tabs').hide();
                    $('.mobilecoveragecheckstep3container').hide();
                    $('.vha-scj-st3-mb-devicestabs').hide();
                    $('.vha-scj-st3-mb-plans').hide();
                    $('.vha-scj-stp3-col2').hide();
                    $('.vha-scj-st3-footer').hide();
                    $('.vha-scj-st3-footer').addClass('displaynone');
                    $('.vha-scj-st3-new-serv').addClass('displaynone');
                    if ($('.vha-scj-last-footer').length == 0) {
                        if ($('.vha-scj-email-quote').length < 1) {
                            //$('.vha-scj-siebelapplet5 div[aria-label="Quote Summary in Sales Quote Order"] div').append('<div class="vha-sc-bldnewpln-cust-dtls mb-4 mr-3 bg-white"><div class="vha-sc-emailid vha-sc-btn-div"><span class="vha-sc-emailid-lbl">Email Id</span><input class="vha-sc-emailid-val" type="email" id="vha-sc-Email"><span class="vha-sc-att-icon" id="TSNSASendEmail"><img src="images/email-24px.svg"></span></div></div>');
                            $('input[aria-label="Email address"]').after('<button class="vha-scj-email-quote">Email quote</button><button class="vha-scj-print-quote">Print quote</button>');
                            $('input[aria-label="Email address"]').css('display', 'flex')
                            $('.vha-scj-siebelapplet7').append($('.vha-scj-siebelapplet4 div').html());
                        } else { //added to update the PDF in the applet when user added new service.
                            document.getElementsByClassName('vha-scj-siebelapplet7')[0].querySelector('iframe').remove();
                            $('.vha-scj-siebelapplet7').append($('.vha-scj-siebelapplet4 div').html());
                        }

                        /*Sushma: 18-12-2025*/
                        $('.vha-scj-siebelapplet9').append('<div class="vha-scj-last-footer bg-white d-flex"><div class="stpLast-btns"><button class="vha-scj-cancel-quote" style="display: None;">Cancel Quote</button><button class="vha-scj-save-exit-quote">Save quote and exit</button><button class="vha-scj-stpLast-back">Back</button></div><div class="stpLast-btns"><button class="vha-scj-submitQuote">Create order</button></div></div>');

                    }
                    $('.vha-scj-stpLast-back').click(function () {
                        //$('.vha-scj-stp3-col1').hide();
                        $('.vha-scj-st3-tabs').show();
                        $('.mobilecoveragecheckstep3container').show();
                        $('.vha-scj-st3-mb-devicestabs').show();
                        $('.vha-scj-st3-mb-plans').show();
                        $('.vha-scj-stp3-col2').show();
                        $('.vha-scj-st3-footer').show();
                        $('.vha-scj-st3-footer').removeClass('displaynone');
                        $('.vha-scj-st3-new-serv').removeClass('displaynone');
                        //$('.vha-scj-siebelapplet4').hide();
                        $('.vha-scj-siebelapplet5').hide();
                        $('.vha-scj-siebelapplet7').hide();
                        $('.vha-scj-siebelapplet9').hide();
                        $('.vha-scj-last-footer').remove();

                    });
                    $('.vha-scj-print-quote').click(function () {
                        SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Quote Summary Attachment Applet"].InvokeMethod("NewQuery");

                        SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Quote Summary Attachment Applet"].InvokeMethod("ExecuteQuery");
                        $('a[name="OrderFileName"]')[0].click();
                    });
                    $('.vha-scj-save-exit-quote').click(function () {
                        let sJsonMsg = JSON.stringify(scJson);
                        fnSaveJsonDomToDB(TheApplication().GetProfileAttr("SSJParentOrderId"), "JSON", sJsonMsg);
                        fnExitSsjPage("Quote Order");
                    });
                    $('.vha-scj-submitQuote').click(function () {
                        var quoteSubmitSer = SiebelApp.S_App.GetService("Workflow Process Manager");
                        var quoteSubmitInp = SiebelApp.S_App.NewPropertySet();
                        //Jeeten: 27-oct: for Soumalya
                        if (SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Quote Summary Header Form Applet"]) {
                            SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Quote Summary Header Form Applet"].InvokeMethod("WriteRecord");
                        } //
                        const SSJParentOrderId = TheApplication().GetProfileAttr("SSJParentOrderId");
                        quoteSubmitInp.SetProperty("ProcessName", "VHA SSJ Update Header Status");
                        quoteSubmitInp.SetProperty("Object Id", SSJParentOrderId);
                        var Output = quoteSubmitSer.InvokeMethod("RunProcess", quoteSubmitInp);
                    });
                    $('.vha-scj-cancel-quote').click(function () {
                        var ssjParentOrdID = TheApplication().GetProfileAttr("SSJParentOrderId");
                        let cancelQt = SiebelApp.S_App.GetService("VF BS Process Manager");
                        let cancelQtIn = SiebelApp.S_App.NewPropertySet();
                        let cancelQtOut = SiebelApp.S_App.NewPropertySet();
                        cancelQtIn.SetProperty("Service Name", "VF SSJ Cancel Quote BS");
                        cancelQtIn.SetProperty("ParOrderId", ssjParentOrdID);
                        cancelQtIn.SetProperty("Method Name", "CancelParentOrder");
                        cancelQtOut = cancelQt.InvokeMethod("Run Process", cancelQtIn);
                    });
                }

                /**Ganesh Quote summary PDF**/

                //Add to cart btn //Jeeten
                $('.vha-scj-step3-nxt').click(function () {
                    let errRes = errMsgs();
                    if (errRes === false) {
                        return false;
                    }
                    if ($(".cart-container").length >= 10) {
                        //$(`.vha-scj-tabs-cont-main .current-plan-warning-box`).removeClass("displaynone");
                        //$(`.vha-scj-tabs-cont-main .current-plan-warning-box .warning-text`).text("Adding more than 10 services into a quote is not allowed.");
                        addToCartValidationChecks("exceedServices"); //dhana
                        return false;
                    }
                    const ok = compatabilityCheck(); //dhana
                    if (!ok) {
                        return false;
                    }
                    if (isFixedServiceLimitExceeded()) { //dhana
						addToCartValidationChecks("exceedFixedFWA");
						return false; //  block
					}

                    let totalItems = checkCartItemLimit(); //dhana
                    if (totalItems > 10 && !allowAddToCart) {
                        addToCartValidationChecks("exceedServiceCount");
                        return false; // Stop adding to cart
                    }

                    $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).addClass("displaynone");
                    resetWarningThemeToDefault(); //dhana
                    $('#vha-ssj-warning').addClass("displaynone"); //dhana
                    let res = cartValidations();
                    if (!res) {
                        if (resumeQuote !== "Y") {
                            if (SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Account Id")) {
                                let valid = validationMsgs("addToCart");
                                if (valid === false) {
                                    return false;
                                }
                            }
                        }
                        var sOffers = "";
                        currentRLI[0].SrvType = "New Service"; //Marvin: To make sure "AddtoCart" will only have "New Service" as service Type.
                        $.map(currentRLI, function (serv) {
                            //Map to fetch values
                            if (sProdConId !== sQuoteId) {
                                sOffers = getOffersSSJ(serv);
                                if (sOffers) {
                                    sOffers.forEach((off, index) => {
                                        let offerChild = {
                                            GPI: off.propArray["GPI"],
                                            Credit: off.propArray["Credit"],
                                            Loyalty: off.propArray["Loyalty"],
                                            Type: off.propArray["Type"],
                                            ProductName: off.propArray["ProductName"],
                                            SplRatingType: off.propArray["SplRatingType"],
                                            TrigPromoCd: off.propArray["TrigPromoCd"]
                                        }
                                        serv.offers.push(offerChild);
                                    });
                                    offerTypeGrouping(sOffers, serv); //Marvin : Added to Group the Offer.
                                }
                            }
                            scJson.QuoteHeader.RootItem.push(serv);
                            //dhana
                            if (SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Account Id")) {
                                updEquipmentLimitCheck = updatedEquipmentLimitCheck("addToCart");
                            }
                            //update cart
                            var container = "";
                            var closer = "";
                            let newServiceCount = 0;
                            //Marvin: Added to update counter from Prod Config
                            if (sProdConId !== sQuoteId) {
                                newServiceCount = scJson.QuoteHeader.RootItem.length;
                            } else {
                                newServiceCount = sSvcCount;
                            }
                            //Map to fetch values
                            $.map(scJson.QuoteHeader.RootItem, function (itm) {
                                if ((itm.CartStatus == "" || itm.CartStatus == null && (itm.CartStatus != "addedToCart" && itm.CartStatus != "UpdateinProgress")) || (sQuoteId !== "" && sProdConId === sQuoteId)) {
                                    container = `<div class="cart-container" id="cart-container-` + itm.Id + `"><div class="serv-status" id="serv-status">Currently editing</div>
										<div class="cart-items-container">
											<div class="item-header d-flex">
												<span class="header-text font-weight-bold new-svc-header">New service ` + (newServiceCount) + `</span>
												<span id="vha-service-cost" class="vha-service-cost float-right font-weight-bold"></span>
												</div>
												<div class="sec-container" style="">
													<div id="prod-list" class="prod-list">`;
                                    if (itm.PlanItem.Name) {
                                        container += `<div id="prod" class="prod row">
														<img src="` + VHAAppUtilities.GetDeviceIcon(itm.PlanItem.Type) + `" alt="img" class="header-icon cart-icon mr-3">
															<span class="item">` + itm.PlanItem.Name + `<br><div class="vha-prop-n">` + itm.Proposition + `</div></span>
															<span class="item-list-price toAdd">$` + itm.PlanItem.Price + `</span>
														</div>`;
                                    }
									if (itm.FixedPlanItem.Name) {
                                        container += `<div id="prod" class="prod row">
														<img src="` + VHAAppUtilities.GetDeviceIcon(itm.FixedPlanItem.Type) + `" alt="img" class="header-icon cart-icon mr-3">
															<span class="item">` + itm.FixedPlanItem.Name + `<br><div class="vha-prop-n">` + itm.Proposition + `</div></span>
															<span class="item-list-price toAdd">$` + itm.FixedPlanItem.Price + `</span>
														</div>`;
                                    }
									$.map(itm.FixedmodemItem, function (dev) {
										if (dev.FixedModem__Name) {
											container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + dev.FixedModem__Name + `</span>
												<span class="item-list-price toAdd">$` + formatNumber(dev.RRP__Inc__GST) + `</span>
											</div>`;
										}
									});
									$.map(itm.DeviceItem, function (dev) {
										if (dev.Name) {
											container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + dev.UI__Source_Product_Name + ", " + dev.UI__Color + ", " + dev.UI__Capacity + `</span>
												<span class="item-list-price toAdd">$` + formatNumber(dev.UI__RRP__Inc__GST) + `</span>
											</div>`;
										}
										if ($('.scj-tab-active')[0].outerText !== "Fixed") {
											if (dev.Insurance) {
												container += `<div id="prod" class="prod row" reldevice = "` + dev.Item__Code + `">
												<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
											   <span class="item">` + dev.Insurance + `</span>
											   <span class="item-list-price toAdd">$` + dev.InsPri + `</span>
												</div>`;
											}
										}
									});
                                    $.map(itm.TabletItem, function (SD) {
                                        if (SD.UI__Source_Product_Name) {
                                            container += `<div id="prod" class="prod row">
												<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
													<span class="item">` + SD.UI__Source_Product_Name + `</span>
													<span class="item-list-price toAdd">$` + SD.UI__RRP__Inc__GST + `</span>
												</div>`;
                                        }
                                        if (SD.Insurance) {
                                            container += `<div id="prod" class="prod row" reldevice = "` + SD.Item__Code + `">
												<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
													<span class="item">` + SD.Insurance + `</span>
													<span class="item-list-price toAdd">$` + SD.InsPri + `</span>
												</div>`;
                                        }
                                    });
                                    $.map(itm.SecondaryItem, function (SD) {
                                        if (SD.Item__Name) {
                                            container += `<div id="prod" class="prod row">
												<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
													<span class="item">` + SD.Item__Name + `</span>
													<span class="item-list-price toAdd">$` + SD.RRP__Inc__GST + `</span>
												</div>`;
                                        }
                                        if (SD.Insurance) {
                                            container += `<div id="prod" class="prod row" reldevice = "` + SD.Item__Code + `">
												<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
													<span class="item">` + SD.Insurance + `</span>
													<span class="item-list-price toAdd">$` + SD.InsPri + `</span>
												</div>`;
                                        }
                                    });

                                    $.map(itm.AccItem, function (dev) {
                                        if (dev.Accessory__Name) {
                                            container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + dev.Accessory__Name + `</span>
												<span class="item-list-price toAdd">$` + dev.Accessory__RRP__Inc__GST + `</span>
											</div>`;
                                        }
                                    });

                                    //Marvin: Added  for after Prod Config
                                    $.map(itm.PackItem, function (pitem) {
                                        if (pitem.Name) {
                                            container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon(pitem.Type) + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + pitem.Name + `</span>
												<span class="item-list-price toAdd">$` + pitem.Price + `</span>
											</div>`;
                                        }
                                    });
									/* Removed for Defect 5713 : Harika

                                    $.map(itm.offers, function (off) {
                                        if (off.ProductName) {
                                            let offProdName = "";
                                            if (off.TrigPromoCd.length > 0 && off.TrigPromoCd !== undefined) {
                                                offProdName = off.TrigPromoCd
                                            } else {
                                                offProdName = off.ProductName
                                            }

                                            container += `<div id="offer-` + itm.Id + `" class="prod row">
												<img src="` + VHAAppUtilities.GetDeviceIcon(off.Type) + `" alt="img" class="header-icon cart-icon mr-3">
													<span class="item">` + offProdName + `</span>
													<span class="item-list-price toSubtract">-$` + (off.SplRatingType == "Loyalty Discount" ? parseFloat(off.Loyalty).toFixed(2) : off.GPI == "Credit" ? parseFloat(off.Credit).toFixed(2) : off.GPI == "Loyalty" ? parseFloat(off.Loyalty).toFixed(2) : off.GPI == "Bonus Data" ? "00.00" : "") + `</span>
												</div>`;
                                        }
                                    });
									
								$.map(itm.offers, function (off) {
									if (off.ProductName) {
										container += `<div id="prod" class="prod row">
												<img src="`+VHAAppUtilities.GetDeviceIcon(off.Type)+`" alt="img" class="header-icon cart-icon mr-3">
													<span class="item">` + off.ProductName + `</span>
													<span class="item-list-price toSubtract">$` + (off.GPI == "Credit" ? parseFloat(off.Credit).toFixed(2) : off.GPI == "Loyalty" ? parseFloat(off.Loyalty).toFixed(2) :  off.GPI == "Bonus Data" ? "00.00" : "" ) + `</span>
												</div>`;
									}
								}); */
								//5713 added Extras in Services for Defect 5713 : Harika
								// Render Pack Items
							$.map(itm.PackItem, function (pitem) {
							    if (pitem.Name) {
							        container += `
							            <div id="prod" class="prod row">
											   <img src="`+VHAAppUtilities.GetDeviceIcon(pitem.Type)+`" alt="img" class="header-icon cart-icon mr-3">
											<span class="item-list-price toAdd">$${pitem.Price}</span>
							            </div>`;
							    }
							});
							// Add Extras Section
							
							container += `
							    <div class="extras">
							        <span id="toggle-extras" style="cursor:pointer;">
							            <span id="extras-icon" style="margin-right:8px;">+</span> Extras
							        </span>
							        <div id="extras-list" style="display:none;"></div>
							    </div>
							`;
							
							
							// Build Extras HTML
							let extrasHTML = '';
							$.map(itm.offers, function (off) {
							    if (off.ProductName) {
							        let price = (off.GPI === "Credit" && off.Credit) ? parseFloat(off.Credit).toFixed(2) :
							                    (off.GPI === "Loyalty" && off.Loyalty) ? parseFloat(off.Loyalty).toFixed(2) :
							                    (off.GPI === "Bonus Data") ? "00.00" : "";
							
							        extrasHTML += `
							            <div class="prod row">
											<img src="`+VHAAppUtilities.GetDeviceIcon(off.Type)+`" alt="img" class="header-icon cart-icon mr-3">
							                <span class="item">${off.ProductName}</span>
							                <span class="item-list-price toSubtract">$${price}</span>
							            </div>`;
							    }
							});
							
							// Append Extras HTML and Toggle
							$(document).ready(function () {
							    $('#extras-list').html(extrasHTML);
							
							    $('#toggle-extras').on('click', function () {
							        $('#extras-list').slideToggle();
							        let icon = $('#extras-icon');
							        icon.text(icon.text() === '+' ? '-' : '+');
							    });
							});
							//5713 : harika

                                    closer = `</div>
												<div id="item-cust-sec` + itm.Id + `" class="item-cust-sec row">
													<button data-id="` + itm.Id + `" id="item-edit-btn-` + itm.Id + `" class="item-edit-btn">Edit</button>
													<select id="opt-drop` + itm.Id + `" class="opt-drop">
														<option selected disabled value=""></option>	 
														<option value="configureservice">Configure service</option>
														<option value="applypromocode" class="apply-promo">Apply promocode</option>
														<option value="removepromocode" id ="rempromo-` + itm.Id + `" class="remove-promo">Remove promocode</option>
														<option value="remove">Remove service</option>
													</select>
												</div>
											</div>
										</div>
									</div>`
                                        //code with customized
                                        //closer = `</div><div id="item-cust-sec` + itm.Id + `" class="item-cust-sec row"><button data-id="` + itm.Id + `" id="item-edit-btn-` + itm.Id + `" class="item-edit-btn">Edit</button><select id="opt-drop` + itm.Id + `" class="opt-drop"><option selected disabled value=""></option>` + sOptCustomized + `<option value="remove">Remove</option></select></div></div></div></div>`

                                        container = container + closer;

                                    $('#vha-scj-New-services .rem-all-serv-sec').before(container);
                                    itm.CartStatus = "addedToCart";
                                    itm.Action = "Add";
                                    itm.Mode = "Saved";

                                    container = "";
                                    calcServiceTotal(`cart-container-` + itm.Id);
                                    manageCartButtons("addedToCart");

                                    $('.item-header').off('click').on('click', function () {
                                        const Accrbody = $(this).next('.sec-container');
                                        const Accrarrow = $(this).find('.arrow-icon');
                                        Accrbody.slideToggle("slow");
                                        Accrarrow.toggleClass('rotate');
                                    });
                                    //Delete service button :Jeet
                                    $('#opt-drop' + itm.Id).on('change', function () {
                                        var selectedValue = $(this).val();
                                        if (selectedValue == "remove") {
                                            sId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('data-id')
                                                removeSerPopup();
                                            $(this).val(''); // added by VK for ST defect
                                        } else if (selectedValue == "applypromocode") {
                                            let sDataId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('data-id'); //Marvin: Added to Capture the Id of the Cart
                                            sApplypromopopup(sDataId);
                                            $(this).val(''); // added by VK for ST defect
                                        }
                                        //Jeeten: 19-dec
                                        else if (selectedValue == "removepromocode") { //Marvin: Added to remove
                                            let sDataId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('data-id');
                                            let sAstIntegId = "";
                                            popUpMsgSSJ(sDataId, sAstIntegId);
                                            $(this).val(''); // added by VK for ST defect
                                        }
                                        //Added to launch the Product Config - Marvin
                                        if (selectedValue == "customize") {
                                            SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Order Entry Line Item List Applet").GetPModel().AttachPreProxyExecuteBinding("ReconfigureCxProd", function (methodName, inputPS, outputPS) {
                                                if (methodName === "ReconfigureCxProd") {
                                                    console.log("ReconfigureCxProd function called via binding.");
                                                }
                                            });
                                            const sLineRec = SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Order Entry Line Item List Applet").GetPModel().Get('GetRawRecordSet');
                                            const sQuoteHeaderId = TheApplication().GetProfileAttr("SSJParentOrderId");
                                            let cartItemId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('data-id');
                                            for (var l = 0; l < sLineRec.length; l++) {
                                                let sCartId = sLineRec[l]["VHA SSJ Cart Item Id"];
                                                if (sCartId === cartItemId) {
                                                    l = sLineRec.length;
                                                    SiebelApp.S_App.SetProfileAttr("FromProdConfig", sQuoteHeaderId);
                                                    const sCustomizeBtn = document.querySelector('[aria-label="Line Items List Applet:Customize"]');
                                                    sCustomizeBtn.click();
                                                } else {
                                                    SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Order Entry Line Item List Applet").GetBusComp("Order Entry - Line Items").InvokeMethod("NextRecord");
                                                }
                                            }
                                        }
                                    });
                                    $('#item-edit-btn-' + itm.Id).off('click').on('click', function () {
                                        let sId = $(this).attr('data-id');
                                        var servName = $(this).closest('.cart-items-container').find(".header-text").html();
                                        $('#vha-ssj-warning').hide();
                                        $('#vha-ssj-msg').hide();
                                        $.map(scJson.QuoteHeader.RootItem, function (i) {
                                            if (i.Id == sId) {
                                                var curStatus = i.CartStatus;
                                                i.CartStatus = "UpdateinProgress";
                                                $("#cart-container-" + sId).addClass('editing');
                                                $('#vha-ssj-view-tittle').text("Edit service");

                                                //$('.cart-container-editing').closest('.cart-container').prepend('<h2 class="currently-editing">Currently editing</h2>');
                                                //expose message in left pane
                                                $('#vha-msg-ln').removeClass("displaynone").removeClass("vha-msg-update");
                                                $('#vha-msg-ln #vha-msg-title').html(`<img src="images/custom/menu-icons/infoIconTooltip_filled.svg" alt="img" class="header-icon cart-icon">
											<span class="vha-msg-itm">You are editing ` + servName + `</span>
											<span id="vha-edit-lnk" service-name="` + servName + `" data-id="` + i.Id + `" data-status="` + curStatus + `" class="vha-edit-lnk float-right">Cancel editing</span>`);
                                                $('#vha-message-box').html('<li>' + i.PlanItem.Name + " - " + i.Proposition + '</li>');
                                                $('#vha-edit-lnk').off('click').on('click', function () {
                                                    let divId = $(this).attr('data-id');
                                                    let curStatus = $(this).attr('data-status');
                                                    $.map(scJson.QuoteHeader.RootItem, function (j) {
                                                        if (j.Id == divId) {
                                                            j.CartStatus = curStatus;
                                                            $('#vha-msg-ln').addClass("displaynone");
                                                            $('#cart-container-' + itm.Id).removeClass("editing");
                                                            //switch button
                                                            $('.vha-scj-step3-upd').addClass("displaynone");
                                                            $('.vha-scj-step3-nxt').removeClass("displaynone");
                                                            // reset plan tiles
                                                            resetPlansTiles();
                                                            //disable buttons: jeeten
                                                            const buttons = document.querySelectorAll(".vha-scj-cart-summary button");
                                                            buttons.forEach(button => {
                                                                button.disabled = false;
                                                            });
                                                            //dhana
                                                            const selectElement = document.querySelectorAll(".opt-drop");
                                                            selectElement.forEach(select => {
                                                                select.classList.remove("disabled-select");
                                                            });
                                                        }
                                                    });
                                                });
                                                //switch button
                                                $('.vha-scj-step3-upd').removeClass("displaynone");
                                                $('.vha-scj-step3-nxt').addClass("displaynone");
                                                //disable buttons: jeeten
                                                const buttons = document.querySelectorAll(".vha-scj-cart-summary button");
                                                buttons.forEach(button => {
                                                    button.disabled = true;
                                                });
                                                //dhana
                                                const selectElement = document.querySelectorAll(".opt-drop");
                                                selectElement.forEach(select => {
                                                    select.classList.add("disabled-select");
                                                });

                                                //call function to highlight left side.
                                                let curretRootItem = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === sId)[0];
                                                if (curretRootItem) {
                                                    if (curretRootItem.DeviceItem.length > 0) {
                                                        let highlightedDevice = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === sId)[0].DeviceItem[0];
                                                        //filteredDevices = DevicesGrouped.filter(obj => obj.name === highlightedDevice.UI__Source_Product_Name);
                                                        filteredDevices = DevicesGrouped; /*sowmya-6340*/
                                                        //CreateDeviceTiles(device,"mobile","highlightcard",highlightedDevice);
                                                        MobilecurrentIndex = 0;
                                                        updateCarousel("mobile", MobilecurrentIndex, "highlightcard", highlightedDevice);

                                                    }
                                                    if (curretRootItem.TabletItem.length > 0) {
                                                        let highlightedDevice = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === sId)[0].TabletItem[0];
                                                        //filteredTablets = Tabletdata.filter(obj => obj.name === highlightedDevice.UI__Source_Product_Name);
                                                        filteredTablets = Tabletdata; /*sowmya-6340*/
                                                        //CreateDeviceTiles(device,"tablet","highlightcard",highlightedDevice);
                                                        TabletcurrentIndex = 0;
                                                        updateCarousel("tablet", TabletcurrentIndex, "highlightcard", highlightedDevice);

                                                    }
                                                }
                                                //call function to higlight plan on left side.
                                                $(`.availableplans .availableplansdetailContainers`).removeClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0);
                                                $(`.availableplans .vha-scj-select-plan`).text("Select").removeClass("selected-card-plan-btn");
                                                let currPlan = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === sId)[0];
                                                if (curretRootItem.DeviceItem.length > 0 || curretRootItem.TabletItem.length > 0) {
                                                    // filterPlans = [...filterDevicePlans];
                                                    if (curretRootItem.DeviceItem.length > 0) {
                                                        displayPlans(jsonplans, "mobile");
                                                        $(`.availableplans .availableplansdetailContainers[data-plan-code="${currPlan.PlanItem.Code}"]`).addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                                                        $(` .availableplans .vha-scj-select-plan[data-plan-code="${currPlan.PlanItem.Code}"]`).text("Selected").addClass("selected-card-plan-btn");
                                                    }
                                                    if (curretRootItem.TabletItem.length > 0) {
                                                        displayPlans(jsonTabletMbbPlans, "tablet");
                                                        $(`.availableplans .availableplansdetailContainers[data-plan-code="${currPlan.PlanItem.Code}"]`).addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                                                        $(` .availableplans .vha-scj-select-plan[data-plan-code="${currPlan.PlanItem.Code}"]`).text("Selected").addClass("selected-card-plan-btn");
                                                    }
                                                } else {
                                                    filterPlans = [...jsonplans];
                                                    if (currPlan.PlanItem.Name) {
                                                        const highlightedPlan = filterPlans.filter((data) => data.propArray.Plan_Code === currPlan.PlanItem.Code);
                                                        displayPlans(jsonplans, "mobile");
                                                        $(`.availableplans .availableplansdetailContainers[data-plan-code="${currPlan.PlanItem.Code}"]`).addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                                                        $(` .availableplans .vha-scj-select-plan[data-plan-code="${currPlan.PlanItem.Code}"]`).text("Selected").addClass("selected-card-plan-btn");
                                                    }
                                                }
                                            }
                                        });
                                    });
                                } else {}
                            });
                            calcTotalCharges();
                        });
                        if (sProdConId !== sQuoteId) //Marvin: Added to skip from Prod Config
                        { //reset cuurentrli
                            let Temp_scJson = JSON.parse(JSON.stringify(OriginalJSON()));
                            currentRLI = [];
                            currentRLI.push(Temp_scJson.QuoteHeader.RootItem[0]);
                            currentRLI[0].Id = 'QLI-' + (scJson.QuoteHeader.RootItem.length + 1);
                            currentRLI[0].SrvType = "New Service";
                        }

                        //reset tiles
                        ResetDeviceTiles();

                        //reset plansTiles
                        resetPlansTiles();
                        //$('#vha-create-qt-btn').removeClass('btnDisabled');
                        $("#loadingIcon").hide();
                        //invoke offer WF
                        //Marvin: Added to enable Configure Selected when item added to Cart
                        $(".vha-scj-step3-cfg-slcd-serv").removeClass("btnDisabled");
                        //Marvi: Added for Cart Numbering
                        CartHeaderCount();
                        //Marvin: Added for CM-6197
                        if (document.getElementsByClassName("scj-device-tab-active")[0].outerText === 'Tablets & MBB') {
                            $('#vha-scj-stp3-tablets-tab').click();
                        }
                    }
					allowAddToCart = false; //sowmya
                    sMSPAvailable = "N";
                    // }else {
                    // 	// alert('Please select atleast one plan to proceed.');
                    // 	$("#loadingIcon").hide();
                    // }
                });

                //Update Cart button :Jeet
                $('.vha-scj-step3-upd').off('click').on('click', function () {

                    let errRes = errMsgs();
                    if (errRes === false) {
                        return false;
                    }

                    if ($('#vha-edit-lnk').attr("data-status") == "existing") {
                        const ok = compatabilityCheck(); //dhana
                        if (!ok) {
                            // DO NOT execute code that hides warnings or continues the flow
                            return false;
                        }
                        if (isFixedServiceLimitExceeded()) { //dhana
							addToCartValidationChecks("exceedFixedFWA");
							return false; //  block
						}
                        let totalItems = checkCartItemLimit(); //dhana
                        if (totalItems > 10) {
                            addToCartValidationChecks("exceedServiceCount");
                            return false; // Stop adding to cart
                        }
                        $('#vha-ssj-warning').addClass("displaynone"); //dhana
                        resetWarningThemeToDefault(); //dhana
                        determineJourneyType(); //dhana
                        //upgradeEligibilityCheck();
                        // updateExistingService(); //dhana
                    } else {
                        // if (currentRLI[0].PlanItem.Name) {
                        if ($(".cart-container").length >= 10) {
                            //$(`.vha-scj-tabs-cont-main .current-plan-warning-box`).removeClass("displaynone");
                            //$(`.vha-scj-tabs-cont-main .current-plan-warning-box .warning-text`).text("Adding more than 10 services into a quote is not allowed.");
                            addToCartValidationChecks("exceedServices"); //dhana
                            return false;
                        }
                        const ok = compatabilityCheck(); //dhana
                        if (!ok) {
                            // DO NOT execute code that hides warnings or continues the flow
                            return false;
                        }
                        if (isFixedServiceLimitExceeded()) { //dhana
							addToCartValidationChecks("exceedFixedFWA");
							return false; //  block
						}
                        let totalItems = checkCartItemLimit(); //dhana
                        if (totalItems > 10) {
                            addToCartValidationChecks("exceedServiceCount");
                            return false; // Stop adding to cart
                        }
                        $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).addClass("displaynone");
                        $('#vha-ssj-warning').addClass("displaynone"); //dhana
                        resetWarningThemeToDefault(); //dhana
                        let res = cartValidations();
                        if (!res) {
                            //scJson.QuoteHeader.RootItem.push(currentRLI);
                            var container = "";
                            var closer = "";
                            var sOffers = "";
                            var serviceName = $("#vha-edit-lnk").attr("service-name");
                            var idx = scJson.QuoteHeader.RootItem.findIndex(item => item.CartStatus === 'UpdateinProgress');
                            var serviceId = "";
                            $.map(scJson.QuoteHeader.RootItem, function (itm) {
                                if (itm.CartStatus === "UpdateinProgress") {
                                    serviceId = itm.Id;
                                }
                            });
                            currentRLI[0].Id = serviceId;
                            currentRLI[0].CartStatus = "UpdateinProgress";
                            //Map to fetch values
                            sOffers = getOffersSSJ(currentRLI[0]);
                            if (sOffers) {
                                sOffers.forEach((off, index) => {
                                    let offerChild = {
                                        GPI: off.propArray["GPI"],
                                        Credit: off.propArray["Credit"],
                                        Loyalty: off.propArray["Loyalty"],
                                        Type: off.propArray["Type"],
                                        ProductName: off.propArray["ProductName"],
                                        SplRatingType: off.propArray["SplRatingType"]
                                    }
                                    currentRLI[0].offers.push(offerChild);
                                });
                                offerTypeGrouping(sOffers, currentRLI[0]); //Marvin : Added to group the offers.
                            }
                            scJson.QuoteHeader.RootItem.splice(idx, 1, currentRLI[0]);
                            $.map(scJson.QuoteHeader.RootItem, function (itm) {
                                if (itm.CartStatus === "UpdateinProgress") {
                                    itm.Id = serviceId;
                                    container = `<h2 class="currently-editing">Currently editing</h2><div class="cart-items-container"><div class="item-header d-flex"><span class="header-text  font-weight-bold new-svc-header">` + serviceName + `</span><span class="vha-edited-txt pl-1 mr-auto">Edited</span><span id="vha-service-cost" class="vha-service-cost float-right font-weight-bold"></span><img src="images/custom/menu-icons/arrow_upMenu.svg" class="arrow-icon"></div><div class="sec-container" style=""><div id="prod-list" class="prod-list">`;
                                    if (itm.PlanItem.Name) {
                                        container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon(itm.PlanItem.Type) + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + itm.PlanItem.Name + `<br><div class="vha-prop-n">` + itm.Proposition + `</div></span>
												<span class="item-list-price toAdd">$` + itm.PlanItem.Price + `</span>
											</div>`;
                                    }
									if (itm.FixedPlanItem.Name) {
                                        container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon(itm.FixedPlanItem.Type) + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + itm.FixedPlanItem.Name + `<br><div class="vha-prop-n">` + itm.Proposition + `</div></span>
												<span class="item-list-price toAdd">$` + itm.FixedPlanItem.Price + `</span>
											</div>`;
                                    }
									$.map(itm.DeviceItem, function (dev) {
                                        if (dev.Name) {
                                            container += `<div id="prod" class="prod row">
										   <img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
											   <span class="item">` + dev.UI__Source_Product_Name + ", " + dev.UI__Color + ", " + dev.UI__Capacity + `</span>
											   <span class="item-list-price toAdd">$` + dev.UI__RRP__Inc__GST + `</span>
										   </div>`;
                                        }
                                    });
									$.map(itm.FixedmodemItem, function (dev) {
										if (dev.FixedModem__Name) {
											container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + dev.FixedModem__Name + `</span>
												<span class="item-list-price toAdd">$` + formatNumber(dev.RRP__Inc__GST) + `</span>
											</div>`;
										}
									});
                                    $.map(itm.TabletItem, function (SD) {
                                        if (SD.UI__Source_Product_Name) {
                                            container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + SD.UI__Source_Product_Name + `</span>
												<span class="item-list-price toAdd">$` + SD.UI__RRP__Inc__GST + `</span>
											</div>`;
                                        }
                                        if (SD.Insurance) {
                                            container += `<div id="prod" class="prod row" reldevice = "` + SD.Item__Code + `">
									<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + SD.Insurance + `</span>
										<span class="item-list-price toAdd">$` + SD.InsPri + `</span>
											</div>`;
                                        }
                                    });
                                    $.map(itm.SecondaryItem, function (SD) {
                                        if (SD.Item__Name) {
                                            container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + SD.Item__Name + `</span>
												<span class="item-list-price toAdd">$` + SD.RRP__Inc__GST + `</span>
											</div>`;
                                        }
                                        if (SD.Insurance) {
                                            container += `<div id="prod" class="prod row" reldevice = "` + SD.Item__Code + `">
									<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + SD.Insurance + `</span>
										<span class="item-list-price toAdd">$` + SD.InsPri + `</span>
											</div>`;
                                        }
                                    });
                                    $.map(itm.AccItem, function (dev) {
                                        if (dev.Accessory__Name) {
                                            container += `<div id="prod" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + dev.Accessory__Name + `</span>
												<span class="item-list-price toAdd">$` + dev.Accessory__RRP__Inc__GST + `</span>
											</div>`;
                                        }
                                    });
                                    $.map(itm.offers, function (off) {
                                        if (off.ProductName) {
                                            container += `<div id="offer-` + serviceId + `" class="prod row">
											<img src="` + VHAAppUtilities.GetDeviceIcon(off.Type) + `" alt="img" class="header-icon cart-icon mr-3">
												<span class="item">` + off.ProductName + `</span>
												<span class="item-list-price toSubtract">-$` + (off.SplRatingType == "Loyalty Discount" ? parseFloat(off.Loyalty).toFixed(2) : off.GPI == "Credit" ? parseFloat(off.Credit).toFixed(2) : off.GPI == "Loyalty" ? parseFloat(off.Loyalty).toFixed(2) : off.GPI == "Bonus Data" ? "00.00" : "") + `</span>
											</div>`;
                                        }
                                    });
                                    closer = `</div><div id="item-cust-sec` + itm.Id + `" class="item-cust-sec row"><button data-id="` + itm.Id + `" id="item-edit-btn-` + itm.Id + `" class="item-edit-btn">Edit</button><select id="opt-drop` + itm.Id + `" class="opt-drop"><option selected disabled value=""></option><option value="configureservice">Configure service</option><option value="applypromocode">Apply promocode</option><option value="remove">Remove service</option></select></div></div></div>`
                                        //code with customized
                                        //closer = `</div><div id="item-cust-sec` + itm.Id + `" class="item-cust-sec row"><button data-id="` + itm.Id + `" id="item-edit-btn-` + itm.Id + `" class="item-edit-btn">Edit</button><select id="opt-drop` + itm.Id + `" class="opt-drop"><option selected disabled value=""></option>` + sOptCustomized + `<option value="remove">Remove</option></select></div></div></div>`
                                        container = container + closer;
                                    $('#cart-container-' + itm.Id).removeClass("editing");
                                    $('#cart-container-' + itm.Id).children().remove();
                                    $('#cart-container-' + itm.Id).append(container);
                                    itm.CartStatus = "addedToCart";
                                    calcServiceTotal(`cart-container-` + itm.Id);
                                    //itm.Mode = "Edit";
                                    //Delete service button :Jeet
                                    /*$("#vha-msg-ln").removeClass("displaynone");
                                    $("#vha-msg-ln").addClass("vha-msg-update");
                                    $("#vha-msg-title").html(`
								<span><img src="` + VHAAppUtilities.GetDeviceIcon("green_tick") + `" alt="img" class="header-icon cart-icon pr-4 ml-2"></span><Strong> Cart updated</Strong>
								<span id="vha-edit-close" class="vha-edit-close float-right ml-auto mr-4 pr-4">X</span>`);
                                    $('#vha-message-box').html('<div>Changes have been made to your order successfully. Select a new item below, edit another service or click Create quote or Create order to continue.</div>');
                                    $('#vha-edit-close').off('click').on('click', function () {
                                        $('#vha-msg-ln').addClass("displaynone");
                                        $("#vha-msg-ln").removeClass("vha-msg-update");
                                    });*/
									// added by sabeeha defect CM-6853
									$(`#vha-ssj-msg`).removeClass('displaynone');
                                $(`#vha-ssj-msg`).html(`<div id="header-msg-title" class="header-msg-title"><div id="vha-header" class="vha-header"><span class="tick-icon"><img src="images/custom/menu-icons/green_tick_24x24.svg" alt="img" class="header-icon cart-icon pr-4 ml-2"/></span><span class="vha-title-cart">Cart updated</span><span id="header-msg-box-close" class="header-msg-box-close float-right ml-auto mr-1 pr-2">X</span></div><div id="vha-header-text" class="vha-header-text">Changes have been made to your order successfully. Select a new item below, edit another service or click Create quote or Create order to continue.</div></div>`);
                                $('#header-msg-box-close').off('click').on('click', function () {
                                    $('#vha-ssj-msg').addClass("displaynone");
                                });
                                $('#vha-ssj-msg').show();
								// added by sabeeha defect CM-6853
                                    $('.vha-scj-step3-upd').removeClass("displaynone");
                                    $('.vha-scj-step3-nxt').addClass("displaynone");
                                    //sowmya
                                    $('#opt-drop' + itm.Id).on('change', function () {
                                        var selectedValue = $(this).val();
                                        if (selectedValue == "remove") {
                                            $(`.availableplansheadingcontainer1 .current-plan-warning-box`).addClass("displaynone");
                                            let sId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('data-id');
                                            var idx = scJson.QuoteHeader.RootItem.findIndex(item => item.Id === sId);
                                            if (idx > -1) {
                                                scJson.QuoteHeader.RootItem.splice(idx, 1);
                                                $("#cart-container-" + sId).remove();
                                                calcServiceTotal(`cart-container-` + sId);
                                            }
                                        }
                                    });
                                    $('.item-header').off('click').on('click', function () {
                                        const Accrbody = $(this).next('.sec-container');
                                        const Accrarrow = $(this).find('.arrow-icon');
                                        Accrbody.slideToggle("slow");
                                        Accrarrow.toggleClass('rotate');
                                    });
                                    $('#item-edit-btn-' + itm.Id).off('click').on('click', function () {
                                        let sId = $(this).attr('data-id');
                                        var servName = $(this).closest('.cart-items-container').find(".header-text").html();
                                        $('#vha-ssj-warning').hide();
                                        $('#vha-ssj-msg').hide();
                                        $.map(scJson.QuoteHeader.RootItem, function (i) {
                                            if (i.Id == sId) {
                                                var curStatus = i.CartStatus;
                                                i.CartStatus = "UpdateinProgress";
                                                //expose message in left pane
                                                $('#vha-msg-ln').removeClass("displaynone").removeClass("vha-msg-update");
                                                $('#vha-msg-ln #vha-msg-title').html(`<img src="` + VHAAppUtilities.GetDeviceIcon("info") + `" alt="img" class="header-icon cart-icon"><span class="vha-msg-itm ml-4">You are editing</span><span id="vha-msg-span" class="vha-msg-span h4">` + i.MSISDN + `</span><span id="vha-edit-lnk" service-name="` + servName + `" data-id="` + i.Id + `" data-status="` + curStatus + `" class="vha-edit-lnk float-right mr-4 pr-4">Cancel editing</span>`);
                                                $('#vha-message-box').html('<ul>' + i.PlanItem.Name + '</ul>');
                                                $('#cart-container-' + itm.Id).addClass("editing");
                                                $('#cart-container-' + itm.Id + ' #serv-status').text("Currently editing");
                                                $('#vha-edit-lnk').off('click').on('click', function () {
                                                    let divId = $(this).attr('data-id');
                                                    let curStatus = $(this).attr('data-status');
                                                    $('.cart-container .cart-container-editing').removeClass("displaynone");
                                                    $.map(scJson.QuoteHeader.RootItem, function (j) {
                                                        if (j.Id == divId) {
                                                            j.CartStatus = curStatus;
                                                            $('#vha-msg-ln').addClass("displaynone");
                                                            $('#cart-container-' + itm.Id).removeClass("editing");
                                                            //switch button
                                                            $('.vha-scj-step3-upd').addClass("displaynone");
                                                            $('.vha-scj-step3-nxt').removeClass("displaynone");
                                                            // reset plan tiles
                                                            resetPlansTiles();
                                                        }
                                                    });
                                                });
                                                //switch button
                                                $('.vha-scj-step3-upd').removeClass("displaynone");
                                                $('.vha-scj-step3-nxt').addClass("displaynone");

                                                //call function to highlight left side.
                                                let curretRootItem = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === sId)[0];
                                                if (curretRootItem) {
                                                    if (curretRootItem.DeviceItem.length > 0) {
                                                        let highlightedDevice = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === sId)[0].DeviceItem[0];
                                                        //filteredDevices = DevicesGrouped.filter(obj => obj.name === highlightedDevice.UI__Source_Product_Name);
                                                        filteredDevices = DevicesGrouped; /*sowmya-6340*/
                                                        //CreateDeviceTiles(device,"mobile","highlightcard",highlightedDevice);
                                                        MobilecurrentIndex = 0;
                                                        updateCarousel("mobile", MobilecurrentIndex, "highlightcard", highlightedDevice);

                                                    }
                                                    if (curretRootItem.TabletItem.length > 0) {
                                                        let highlightedDevice = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === sId)[0].TabletItem[0];
                                                        //filteredTablets = Tabletdata.filter(obj => obj.name === highlightedDevice.UI__Source_Product_Name);
                                                        filteredTablets = Tabletdata; /*sowmya-6340*/
                                                        //CreateDeviceTiles(device,"tablet","highlightcard",highlightedDevice);
                                                        TabletcurrentIndex = 0;
                                                        updateCarousel("tablet", TabletcurrentIndex, "highlightcard", highlightedDevice);

                                                    }
                                                }
                                                //call function to higlight plan on left side.
                                                $(`.availableplans .availableplansdetailContainers`).removeClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0);
                                                $(`.availableplans .vha-scj-select-plan`).text("Select").removeClass("selected-card-plan-btn");
                                                let currPlan = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === sId)[0];
                                                if (curretRootItem.DeviceItem.length > 0 || curretRootItem.TabletItem.length > 0) {
                                                    filterPlans = [...filterDevicePlans];
                                                    if (curretRootItem.DeviceItem.length > 0) {
                                                        displayPlans(filterDevicePlans, "mobile");
                                                        $(`.availableplans .availableplansdetailContainers[data-plan-code="${currPlan.PlanItem.Code}"]`).addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                                                        $(` .availableplans .vha-scj-select-plan[data-plan-code="${currPlan.PlanItem.Code}"]`).text("Selected").addClass("selected-card-plan-btn");
                                                    }
                                                    if (curretRootItem.TabletItem.length > 0) {
                                                        displayPlans(filterDevicePlans, "tablet");
                                                        $(`.availableplans .availableplansdetailContainers[data-plan-code="${currPlan.PlanItem.Code}"]`).addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                                                        $(` .availableplans .vha-scj-select-plan[data-plan-code="${currPlan.PlanItem.Code}"]`).text("Selected").addClass("selected-card-plan-btn");
                                                    }
                                                } else {
                                                    filterPlans = [...jsonplans];
                                                    if (currPlan.PlanItem.Name) {
                                                        const highlightedPlan = filterPlans.filter((data) => data.propArray.Plan_Code === currPlan.PlanItem.Code);
                                                        displayPlans(jsonplans, "mobile");
                                                        $(`.availableplans .availableplansdetailContainers[data-plan-code="${currPlan.PlanItem.Code}"]`).addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                                                        $(` .availableplans .vha-scj-select-plan[data-plan-code="${currPlan.PlanItem.Code}"]`).text("Selected").addClass("selected-card-plan-btn");
                                                    }
                                                }
                                            }

                                        });
                                    });

                                }
                            });
                            calcTotalCharges();

                            //switch button
                            $('.vha-scj-step3-upd').addClass("displaynone");
                            $('.vha-scj-step3-nxt').removeClass("displaynone");
                            // $('#vha-msg-ln').addClass("displaynone");
                            const buttons = document.querySelectorAll(".vha-scj-cart-summary button");
                            buttons.forEach(button => {
                                button.disabled = false;
                            });
                            //dhana
                            const selectElement = document.querySelectorAll(".opt-drop");
                            selectElement.forEach(select => {
                                select.classList.remove("disabled-select");
                            });
                            // reset tiles
                            ResetDeviceTiles();

                            //reset plansTiles
                            resetPlansTiles();

                        }
                        // else{
                        //  alert('Please select atleast one plan to update cart');
                        // }

                        //reset cuurentrli
                        let Temp_scJson = JSON.parse(JSON.stringify(OriginalJSON()));
                        currentRLI = [];
                        currentRLI.push(Temp_scJson.QuoteHeader.RootItem[0]);
                        currentRLI[0].Id = 'QLI-' + (scJson.QuoteHeader.RootItem.length + 1);
                        currentRLI[0].SrvType = "New Service";
                    }
                    sMSPAvailable = "N";
                    manageCartButtons("UpdateCart");

                    
                })

                function determineJourneyType() {
                    let startDate = filteredExistingServices.ListOfRatePlan.RatePlan["Start Date"];
                    let endDate = filteredExistingServices.ListOfRatePlan.RatePlan["End Date"];
                    // Determine upgrade or rpc service type
                    // 1. Plan and Mobile
                    if ((Object.keys(currentRLI[0].PlanItem).length > 0) && (currentRLI[0].DeviceItem.length > 0 || currentRLI[0].TabletItem.length > 0)) {
                        currentRLI[0].SrvType = "Upgrade Service";
                        ssjUpgradeType = "Upgrade to New plan";
                        upgradeEligibilityCheck();
                    }
                    // 2. Plan
                    else if ((Object.keys(currentRLI[0].PlanItem).length > 0) && (currentRLI[0].DeviceItem == 0 && currentRLI[0].TabletItem == 0)) {
                        if ((currentRLI[0].PlanItem.PaymentTerm != "Month to month") && (startDate != undefined) && (endDate != undefined)) { //CM-6719 -Dhana
                            evaluatePlanForUpgradeOrRpc();
                        } else {
                            if ((currentRLI[0].PlanItem.PlanJourneyType === "RPC") || (currentRLI[0].PlanItem.PlanJourneyType === "UniqueRPC")) {
                                currentRLI[0].SrvType = "Modify Service";
                                // ssjUpgradeType = "Upgrade to New plan";  //check for RPC is required or not
                                updateExistingService();
                            } else {
                                //currentRLI[0].SrvType = "Upgrade Service"; //modified for DFA as upgrade service is not applicable for DFA
                                currentRLI[0].SrvType = "Modify Service";
								ssjUpgradeType = "Upgrade to New plan";
                                upgradeEligibilityCheck();
                            }
                        }
                    }
                    // 3. Mobile
                    else if ((Object.keys(currentRLI[0].PlanItem).length === 0) && (currentRLI[0].DeviceItem.length > 0 || currentRLI[0].TabletItem.length > 0)) {
                        currentRLI[0].SrvType = "Upgrade Service";
                        ssjUpgradeType = "Upgrade RRP on Installment";
                        upgradeEligibilityCheck();
                    }
                }

                function upgradeEligibiltyBsCall(exstServ) {
                    var BS = SiebelApp.S_App.GetService("Workflow Process Manager");
                    var Inputs = SiebelApp.S_App.NewPropertySet();
                    Inputs.SetProperty("ProcessName", "VHA SSJ Check Upgrade Eligibility WF");
                    Inputs.SetProperty("Object Id", exstServ.AssetId);
                    var Output = BS.InvokeMethod("RunProcess", Inputs);
                    if (Output) {
                        var eligibilityResponse = Output.GetChildByType("ResultSet").propArray;
                    }
                    return eligibilityResponse;
                }

                function upgradeEligibilityCheck() {
                    let eligibilityResponse;

                    if (!ssjUpgradeType) {
                        return false;
                    }

                    var eid = $('#vha-edit-lnk').attr('data-id');
                    let exstServ = scJson.QuoteHeader.ExistingServices[0].filter(obj => obj.MSISDN === eid)[0];

                    // Call Siebel WF
                    if (ssjUpgradeType === "Upgrade to New plan" || ssjUpgradeType === "Upgrade RRP on Installment") {
                        eligibilityResponse = upgradeEligibiltyBsCall(exstServ);

                    }

                    // Apply logic
                    if (eligibilityResponse) {
                        var overrideResp = eligibilityResponse.EnableTenureOverride;
                        // Y/N
                        var eligUpgrade = eligibilityResponse.DisplayEligForUpgrade;
                        // Y/N
                        var eligOutright = eligibilityResponse.DisplayEligForOutright;
                        // Y/N

                        if (overrideResp === "Y") {
                            if (ssjUpgradeType === "Upgrade RRP on Installment") {
                                if (eligOutright === "N") {
                                    upgradeEligibilityshowPopupHardStop();
                                    return false;
                                } else if (eligOutright === "C") {
                                    upgradeEligibilityshowPopupOverride();
                                    return false;
                                } else {
                                    updateExistingService();
                                }

                            } else if (ssjUpgradeType === "Upgrade to New plan") {
                                if (eligUpgrade === "N") {
                                    upgradeEligibilityshowPopupHardStop();
                                    return false;
                                } else if (eligUpgrade === "C") {
                                    upgradeEligibilityshowPopupOverride();
                                    return false;
                                } else {
                                    updateExistingService();
                                }
                            }
                        }
                        if (overrideResp === "N") {
                            if (ssjUpgradeType === "Upgrade RRP on Installment") {
                                if (eligOutright === "N") {
                                    upgradeEligibilityshowPopupHardStop();
                                    return false;
                                } else {
                                    updateExistingService();
                                }
                            } else if (ssjUpgradeType === "Upgrade to New plan") {
                                if (eligUpgrade === "N") {
                                    upgradeEligibilityshowPopupHardStop();
                                    return false;
                                } else {
                                    updateExistingService();
                                }
                            }
                        }
                    }
                }

                function upgradeEligibilityshowPopupHardStop() {
                    var html = `<div id="VHA-hardstop-dialog">
										<div class="vha-header">
											<h3>Upgrade ineligible</h3>
		<span class="upgrade-popup-close">&times;</span>					
													</div>
	<div id="step2divider1" class="upgrdedividertop"></div>
		<span class="vha-body"> This service is not eligible to be Upgraded as it was recently connected or upgraded </span>
	<div id="step2divider2" class="upgradedividerbottom"></div>
	<div id="divider2bottom" class ="divider2bottom"></div>
	<button class="btn" id="VHA-close-btn">Close</button>
				
									</div>`;
                    $("#VHA-hardstop-dialog").remove();
                    // remove any existing dialog
                    $("body").append(html);
                    var dialog = $("#VHA-hardstop-dialog").dialog({
                        modal: true,
                        resizable: false,
                        width: 650,
                        height: "auto",
                        title: "",
                        dialogClass: "vha-dialog",
                        open: function () {
                            $(".ui-dialog-titlebar").hide();
                            // hide default title bar
                        }
                    });
                    $("#VHA-close-btn").off("click").on("click", function () {
                        dialog.dialog("close");
                        $("#VHA-hardstop-dialog").remove();
                    });
                }

                function upgradeEligibilityshowPopupOverride() {
                    var bsRespCheck1 = SiebelApp.S_App.GetService("VF BS Process Manager");
                    var psInputs1 = SiebelApp.S_App.NewPropertySet();
                    var psOutputs1 = SiebelApp.S_App.NewPropertySet();
                    psInputs1.SetProperty("Service Name", "Workflow Process Manager");
                    psInputs1.SetProperty("Method Name", "RunProcess");
                    psInputs1.SetProperty("ProcessName", "VHA SSJ Get Details BC Generic WF");
                    psInputs1.SetProperty("LOVType", "VHA_UPGRADE_OVERRIDE_DESC");
                    psOutputs1 = bsRespCheck1.InvokeMethod("Run Process", psInputs1);
                    var lovCount = psOutputs1.GetChildByType("ResultSet").GetChild(0).GetChildCount();
                    //Based on this LOV count you can extract the DisplayValue property to get the list of items in drop-down

                    var html = `<div id="VHA-override-dialog">
											<div class="vha-header">
											<h3 class="upgrade-title">Upgrade ineligible</h3>
											<div class="vha-close-icon"></div>
											</div>
											<div class="vha-upgrade-bottom-line"></div>
											<div class="vha-body">
											<p>This service is not eligible to be Upgraded as it was recently connected or upgraded.</br>To override the upgrade eligibilty,please select a reason code from the list below.</p>
											<label><span class="vha-reason-sign">*</span><span class="vha-reason-text"> Reason</span></label>
											<select id="VHA-reason" style="width:30%; margin-top:8px;">
											<option disabled selected hidden>Select</option>
											</select>
											</div>
											<div class="vha-footer" style="text-align:right; margin-top:15px;">
											<button class="btn btn-secondary" id="VHA-cancel-btn" style="margin-right:10px;">Cancel</button>
											<button class="btn btn-primary" id="VHA-proceed-btn">Proceed</button>
											</div>
											</div>`;

                    $("#VHA-override-dialog").remove();
                    // remove old dialog if any
                    $("body").append(html);
                    var dialog = $("#VHA-override-dialog").dialog({
                        modal: true,
                        resizable: false,
                        width: 655,
                        height: "auto",
                        title: "",
                        dialogClass: "vha-dialog",
                        open: function () {
                            $(".ui-dialog-titlebar").hide();
                        }
                    });
                    for (var i = 0; i < lovCount; i++) {

                        var displayValue = psOutputs1.GetChildByType("ResultSet").GetChild(0).GetChild(i).propArray["DisplayValue"];
                        console.log(displayValue);
                        $("#VHA-reason").append(`<option value="${displayValue}">${displayValue}</option>`);

                    }
                    // Cancel button
                    $("#VHA-cancel-btn").off("click").on("click", function () {
                        dialog.dialog("close");
                        $("#VHA-override-dialog").remove();
                    });
                    // Proceed button
                    $("#VHA-proceed-btn").off("click").on("click", function () {

                        var reason = $("#VHA-reason").val();
                        if ((reason === "Select")) {

                            return false;
                        } else {
                            currentRLI[0].UpgradeEligibilityReason = reason;
                            updateExistingService(reason);
                            dialog.dialog("close");
                        }
                    });
                }

                function evaluatePlanForUpgradeOrRpc() {
                    var popupHtmlApply = `<div id="plantermPopup" class="promo-popup-overlay">
		        <div class="planterm-popup-box">
				<div class="planterm-popup-header">
		            <span class="planterm-popup-close"><img src="images/custom/menu-icons/Cross_20x20.svg"/></span>
		            <h3 class="planterm-header-popup-title">The items you have selected require further action before they can be added to cart.</h3>
		        </div>
					<div class="planterm-popup-content">
		                <p>Would you like to transfer the term or start a new term for the new plan?</p>	
						<label for="termSelect" class="popup-label planterm">
					        <span class="required">*</span>Term
					    </label>
		               <select id="termSelect" class="popup-select" required>
							<option value="" disabled selected hidden>Select</option>
		                    <option value="12 months">12 months</option>
		                    <option value="Transfer">Transfer</option>
		                </select>

		            </div>
		            <div class="planterm-popup-actions">
		                <button id="cancelBtn" class="btn btn-cancel">Cancel</button>
		                <button id="proceedBtn" class="btn btn-proceed">Proceed</button>
		            </div>
		        </div>
		        </div>`;
                    $("body").append(popupHtmlApply);
                    dialog = $("#plantermPopup").dialog({
                        autoOpen: false,
                        zIndex: 10000,
                        resizable: false,
                        width: 650,
                        height: 286,
                        modal: true,
                        open: function () {
                            // Remove the title bar
                            $(this).parent().find(".ui-dialog-titlebar").remove();
                        }

                    });
                    dialog.dialog("open");

                    // Remove all inline styles after opening
                    document.getElementById('plantermPopup').removeAttribute('style');

                    $("#termSelect").on("change", function () {
                        const value = $(this).val();
                        const formatDate = d => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getFullYear()).slice(-2)}`;
                        const startDate = formatDate(new Date());
                        const endDate = formatDate(new Date(new Date().setFullYear(new Date().getFullYear() + 1)));

                        $("#termSelect").data("startDate", startDate);
                        $("#termSelect").data("endDate", endDate);

                        // Reset previous details
                        $(".term-details").remove();

                        if (value === "12 months") {
                            $(this).css("color", "#0a2a4a");
                            // Render details
                            const detailsHtml = `
						<div class="term-details">
							<p><strong>Term</strong> ${value}</p>
							<p><strong>Start Date</strong> ${startDate}</p>
							<p><strong>End Date</strong> ${endDate}</p>
						</div>
						`;
                            $("#termSelect").after(detailsHtml);
                        } else if (value === "Transfer") {
                            $(this).css("color", "#0a2a4a");
                            $(".term-details").remove();
                        } else {
                            $(this).css("color", "#999");
                        }
                    });

                    $("body").off('click').on("click", "#cancelBtn", function () {
                        $("#plantermPopup").remove();
                    }).on("click", '.planterm-popup-close', function () {
                        $("#plantermPopup").remove();
                    })

                    $("#proceedBtn").on("click", function () {
                        var selectedTerm = $("#termSelect").val(); // get selected term from dropdown
                        if (selectedTerm === "Select") {
                            return false;
                        } else if (selectedTerm === "12 months") {
                            currentRLI[0].SrvType = "Upgrade Service";
                            currentRLI[0].PlanContractTerm = selectedTerm;
                            currentRLI[0].ContractStartdate = $("#termSelect").data("startDate")
                                currentRLI[0].ContractEnddate = $("#termSelect").data("endDate");
                            ssjUpgradeType = "Upgrade to New plan";
                            upgradeEligibilityCheck();
                            dialog.dialog("close");
                        } else if (selectedTerm === "Transfer") {
                            currentRLI[0].SrvType = "Modify Service";
                            updateExistingService();
                            dialog.dialog("close");
                        }
                    });
                }

                //Apply MSP offers
                $('#vha-msp-offer-btn').off('click').on('click', function () {
                    if ($("#vha-scj-New-services .cart-container").length > 0 || $('#vha-scj-Existing-services').find('div#prod-list-title').length > 0) {
                        var inpRowSet = SiebelApp.S_App.NewPropertySet();
                        var row = SiebelApp.S_App.NewPropertySet();
                        inpRowSet.SetType("InputRowSet");
                        if ($("#vha-scj-New-services .cart-container").length > 0) {
                            $.map(scJson.QuoteHeader.RootItem, function (service) {
                                row.SetType("Row");
                                row.SetProperty("RtQliId", service.Id);
                                row.SetProperty("RtAssetId", "");
                                row.SetProperty("SrvType", service.SrvType);
                                row.SetProperty("NewPlanId", service.PlanItem.Code);
                                row.SetProperty("NewProposId", service.PropSAMId);
                                inpRowSet.AddChild(row.Clone());
                                row.Reset();
                            });
                        }
                        if ($('#vha-scj-Existing-services').find('div#prod-list-title').length > 0) {
                            var updatedExistingServices = [scJson.QuoteHeader.ExistingServices[0].filter(obj => (obj.update))[0]];
                            $.map(updatedExistingServices, function (service) {
                                if (service.update.plan) {
                                    row.SetType("Row");
                                    row.SetProperty("RtQliId", service.MSISDN);
                                    row.SetProperty("RtAssetId", service.AssetId);
                                    row.SetProperty("SrvType", service.update.SrvType);
                                    row.SetProperty("NewPlanId", service.update.plan.Code);
                                    row.SetProperty("NewProposId", service.update.PropSAMId);
                                    inpRowSet.AddChild(row.Clone());
                                    row.Reset();
                                }
                            });
                        }
                        var wfInput = SiebelApp.S_App.NewPropertySet();
                        var wfOutput = SiebelApp.S_App.NewPropertySet();
                        wfInput.AddChild(inpRowSet);
                        wfInput.SetProperty("BillAccId", SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Parent Order Form Applet'].GetBusComp().GetFieldValue("Billing Account Id"));
                        wfInput.SetProperty("Object Id", SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Parent Order Form Applet'].GetBusComp().GetFieldValue("Id"));
                        console.log(wfInput);
                        wfOutput = VHAAppUtilities.CallWorkflow("VHA SSJ Calculate MSP Driver Process", wfInput);

                        if (wfOutput) {
                            var sMSPrecords = wfOutput.GetChildByType("OutRowSet");
                            console.log("PS", sMSPrecords);
                            sMSPrecords = VHAAppUtilities.propertySetToJson(sMSPrecords);
                            $.map(sMSPrecords.children, function (msp) {
                                if (msp.RtAssetId == "") {
                                    let curretRootItem = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === msp.RtQliId)[0];
                                    curretRootItem.mspOffers = msp
                                } else {
                                    let curretRootItem = scJson.QuoteHeader.ExistingServices[0].filter(obj => obj.AssetId === msp.RtAssetId)[0];
                                    if (curretRootItem) {
                                        curretRootItem.mspOffers = msp
                                    }
                                }
                            });
                            addMSPitems();
                            if (MSPpresent == "Y") {
                                $(`#vha-ssj-msg`).removeClass('displaynone');
                                $(`#vha-ssj-msg`).html(`<div id="header-msg-title" class="header-msg-title"><div id="vha-header" class="vha-header"><span class="tick-icon"><img src="images/custom/menu-icons/green_tick_24x24.svg" alt="img" class="header-icon cart-icon pr-4 ml-2"/></span><span class="vha-title-cart">Cart updated</span><span id="header-msg-box-close" class="header-msg-box-close float-right ml-auto mr-1 pr-2">X</span></div><div id="vha-header-text" class="vha-header-text">Bundle and save calculation is completed.</div></div>`);
                                $('#header-msg-box-close').off('click').on('click', function () {
                                    $('#vha-ssj-msg').addClass("displaynone");
                                });
                                $('#vha-ssj-msg').show();
                            } else {
                                $(`#vha-ssj-warning`).removeClass('displaynone');
                                $(`#vha-ssj-warning`).html(`<div id="header-warning-title" class="header-warning-title"><div id="vha-header" class="vha-header"><span class="warning-icon"><img src="images/custom/vha-scj-warningIcon_20_20.svg" alt="img" class="header-icon cart-icon pr-4 ml-2"/></span><span class="vha-title-cart">Cart updated</span><span id="header-warning-box-close" class="header-warning-box-close float-right ml-auto mr-1 pr-2">X</span></div><div id="vha-header-text" class="vha-header-text">The items in your cart are not eligible for bundle and save.</div></div>`);
                                $('#header-warning-box-close').off('click').on('click', function () {
                                    $('#vha-ssj-warning').addClass("displaynone");
                                });
                                $('#vha-ssj-warning').show();
                            }
                            //ended by sabeeha
                            $('#vha-create-qt-btn').removeClass('btnDisabled');
                        } else {
                            console.log("No response from WF -'VHA SSJ Calculate MSP Driver Process'. Inputs: ", wfInput);
                        }

                    } else {
                        alert("No new/updated services are available to apply MSP offers ! Kindly add a new service or update existing service to apply MSP offers.");
                    }
                });
                //Add line-items under service root: Jeet
                function addMSPitems() {
                    //New Service: MSP
                    let container = "",
                    sMSPval = "";
                    MSPpresent = "Y"; //changed to Y for DFA
                    $('#vha-ssj-msg').addClass("displaynone");
                    $('#vha-ssj-warning').addClass("displaynone");
                    $.map(scJson.QuoteHeader.RootItem, function (itm) {
                        if ($('#cart-container-' + itm.Id + ' #prod-list .mspoffer').length > 0) {
                            $('#cart-container-' + itm.Id + ' #prod-list .mspoffer').remove();
                        }
                        sMSPval = 0.00;
                        container = "";
                        if (itm.mspOffers.ItmDiscName) {
                            MSPpresent = "Y";
                            sMSPval = itm.mspOffers.NewMSPDiscVal;
                            //sMSPval = isNaN(parseFloat(sMSPval)) == true ? "": parseFloat(sMSPval);
                            if (sMSPval != "") {
                                sMSPval = parseFloat(sMSPval).toFixed(2);
                            } else {
                                sMSPval = 0.00;
                                sMSPval = parseFloat(sMSPval).toFixed(2);
                            }
                            if (parseFloat(sMSPval) > 0) //insert item
                            {
                                container = `<div id="prod" class="prod row mspoffer"><img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3"><span class="item">` + itm.mspOffers.ItmDiscName + `</span><span class="item-list-price toSubtract">$` + sMSPval + `</span></div>`;
                                $('#cart-container-' + itm.Id + ' #prod-list').append(container);
                            }
                        };
                    });
                    //Existing Service: MSP
                    container = "";
                    sMSPval = "";
                    $.map(scJson.QuoteHeader.ExistingServices[0], function (itm) {
                        if (itm.mspOffers) {
                            if (itm.mspOffers.PrevMSPEligible != itm.mspOffers.NewMSPEligible || (itm.mspOffers.PrevMSPEligible == itm.mspOffers.NewMSPEligible && (itm.mspOffers.PrevMSPDiscVal != itm.mspOffers.NewMSPDiscVal))) {
                                if ($('#cart-container-' + itm.MSISDN + ' .prod-list .mspoffer-new').length > 0) {
                                    $('#cart-container-' + itm.MSISDN + ' .prod-list .mspoffer-new').remove();
                                }
                                if ($('#cart-container-' + itm.MSISDN + ' .vha-existing-box .mspoffer-new').length > 0) {
                                    $('#cart-container-' + itm.MSISDN + ' .vha-existing-box .mspoffer-new').remove();
                                }
                                if ((itm.mspOffers.PrevMSPEligible == "Y" && itm.mspOffers.NewMSPEligible == "N") || (itm.mspOffers.PrevMSPEligible == "Y" && itm.mspOffers.NewMSPEligible != "" && itm.mspOffers.PrevMSPDiscVal != itm.mspOffers.NewMSPDiscVal)) {
                                    if ($('#cart-container-' + itm.MSISDN + ' .prod-list .exmsp').length > 0) {
                                        $('#cart-container-' + itm.MSISDN + ' .prod-list .exmsp').addClass("strike");
                                    }
                                }
                                if (itm.mspOffers.NewMSPEligible == "Y") {
                                    container = "";
                                    sMSPval = "";
                                    sMSPval = itm.mspOffers.NewMSPDiscVal;
                                    if (sMSPval == "")
                                        sMSPval = 0.00;
                                    sMSPval = parseFloat(sMSPval).toFixed(2);
                                    if (parseFloat(sMSPval) > 0) {
                                        container = `<div id="prod" class="prod row mspoffer-new"><img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3"><span class="item">` + itm.mspOffers.ItmDiscName + `</span><span class="item-list-price toSubtract">$` + sMSPval + `</span></div>`;
                                        //insert item
                                        if ($('#cart-container-' + itm.MSISDN + ' .vha-existing-box #prod-list-title').length > 0) {
                                            $('#cart-container-' + itm.MSISDN + ' .vha-existing-box').append(container);
                                            MSPpresent = "Y"; //added by sabeeha
                                        } else {
                                            $('#cart-container-' + itm.MSISDN + ' .prod-list').append(container);
                                            MSPpresent = "Y"; //added by sabeeha
                                        }
                                    }
                                }
                            }
                        }
                    });
                    //Recalculate prices of services.
                    recalculateCartPrices();
                    sMSPAvailable = "Y"; // added by vinay
                    return MSPpresent;
                }

                //recalculateCartPrices : Jeeten
                function recalculateCartPrices() {
                    $.map($('#vha-scj-New-services .cart-container'), ser => {
                        calcServiceTotal(ser.id);
                        calcTotalCharges();
                    })
                }

                // view purchase & offer details   sowmya
                $('#vha-qt-offer-btn').on('click', function () {
                    if (sMSPAvailable === "N") {
                        sMspButtonCheckPopup();
                    } else {
                        function renderExisting() {
                            const existingService = document.querySelectorAll("#vha-scj-Existing-services .cart-items-container");
                            const elist = Array.from(existingService).map(container => {
                                const clone = container.cloneNode(true);
                                clone.querySelectorAll('.arrow-icon').forEach(el => el.remove());
                                clone.querySelectorAll(".item-cust-sec, .item-EEF-btn, .item-edit-btn, .opt-drop").forEach((el) => el.remove());
                                clone.querySelectorAll('.vha-oom-container').forEach(label => {
									const hasLabel = label.querySelector(
										[".vha-out-of-market",
										".image-warning",
										".vha-oom-text",].join(",")) !== null;
									const hasContent = (label.textContent && label.textContent.trim().length>0) || label.children.length > 0;
									if (hasLabel || hasContent) {
										label.style.display = 'inline-flex';
										label.classList.add('expanded','popup-visible');
										label.setAttribute('aria-expanded','true');
									} else {
										label.remove();
									}
								});
								clone.querySelectorAll('.vha-active').forEach(label1 => {
									const hasLabel1 = label1.querySelector(
										[".green-tick",
										".vha-edited-txt",].join(",")) !== null;
									const hasContent1 = (label1.textContent && label1.textContent.trim().length>0) || label1.children.length > 0;
									if (hasLabel1 || hasContent1) {
										$('<style>').prop('type', 'text/css').html(`.vha-active, .vha-edited-txt, .green-tick{
										display: inline-flex;
										}
										`).appendTo('head');
										label1.style.display = 'inline-flex !important';
										label1.classList.add('expanded','popup-visible');
										label1.setAttribute('aria-expanded','true');
									} else {
										label1.remove();
									}
								});

								// for upgrade details
                                clone.querySelectorAll('.vha-existing-box').forEach(upg => {
                                    const hasDetails =
                                        upg.querySelector(
                                            [".prod.row.mr-auto",
                                                ".item-list-title",
                                                ".item-list-price",
                                                ".item-list-price-toadd",
                                                ".item-list-price-tosubtract",
                                                ".header-icon",
                                            ].join(",")) !== null;
                                    const hasAnyContent =
                                        (upg.textContent && upg.textContent.trim().length > 0) || upg.children.length > 0;
                                    if (hasDetails || hasAnyContent) {
                                        upg.style.display = 'block';
                                        upg.classList.add('expanded', 'popup-visible');
                                        upg.setAttribute('aria-expanded', 'true');
                                        const parent = upg.parentElement || clone;
                                        parent.querySelectorAll('.item-cust-sec, .item-EEF-btn, .item-edit-btn').forEach(el => el.remove());
                                    } else {
                                        upg.remove();
                                    }
                                });
                                return clone.outerHTML;
                            });
                            return elist.join('');
                        }

                        function renderNew() {
                            const newService = document.querySelectorAll("#vha-scj-New-services .cart-items-container");
                            const nlist = Array.from(newService).map(container => {
                                const clone = container.cloneNode(true);
                                const infoCircle = document.createElement('span');
                                infoCircle.innerHTML = '<img src="images/custom/menu-icons/Tooltip_20x20.svg" alt="img" class="header-icon cart-icon ml-auto  mr-1">';
                                clone.querySelector('.vha-service-cost').prepend(infoCircle);
                                clone.querySelectorAll('.item-cust-sec, .arrow-icon').forEach(el => el.remove());
                                return clone.outerHTML;
                            });
                            return nlist.join('');
                        }

                        function renderOfferUI() {
                            const offer = document.querySelector(".vha-offer-UI");
                            if (!offer)
                                return "<p>No bill found</p>";
                            const clone = offer.cloneNode(true);
                            const dueToday = clone.querySelector(".vha-due-today");
                            if (dueToday)
                                dueToday.remove();
                            const quoteBtns = clone.querySelector(".vha-quote-btn-sec");
                            if (quoteBtns)
                                quoteBtns.remove();
                            return clone.outerHTML;
                        }

                        // Overlay (dark background)
                        const overlayHtml = `<div id="customOverlay" class="customOverlay"></div>`;

                        // Popup box
                        /*const popupHtml = `
			   <div id="customPopup" class="customPopup">
				   <div id="details-title" class="details-title">
					   <h3>Purchase & offer details</h3>
					   <button id="closePopup" class="button">✖</button>
				   </div>
				   <hr/>
				   <div class="body">
					   <div class="body-details">
						   <h4>Account level products
							   <span class="amt">-$0.00</span>
						   </h4>
						   <p class="return">No account level products.<p>
					   </div>
					   <div class="service">
						   <h4>Existing services</h4>
						   <div id="popupExisting" class="popupExisting"></div>
					   </div>
					   <div class="service">
						   <h4>New services</h4>
						   <div id="popupNew" class="popupNew"></div>
					   </div>
					   <div id="popupBill" class="popupBill"></div>
					   <button type="button" id="closePopup" class="btn btn-danger" data-bs-dismiss="modal">Close</button>
				   </div>
			   
				 </div>
				   `;*/
				const popupHtml = `
			   <div id="customPopup" class="customPopup">
				   <div id="details-title" class="details-title">
					   <h3>Purchase & offer details</h3>
					   <button id="closePopup" class="button">✖</button>
				   </div>
				   <hr/>
				   <div class="body">
					   <div class="body-details">
						   <div class="vha-off-acclevel">Account level products
							   <span class="amt">-$0.00</span>
						   </div>
						   <p class="return">No account level products.<p>
					   </div>
					   <div class="service">
						   <h4>Existing services</h4>
						   <div id="popupExisting" class="popupExisting"></div>
					   </div>
					   <div class="service">
						   <h4>New services</h4>
						   <div id="popupNew" class="popupNew"></div>
					   </div>
					   <div id="popupBill" class="popupBill"></div>
					   
				   </div>
				   <div class="divider"></div>
					<button type="button" id="closePopup" class="btn vha-btn-close" data-bs-dismiss="modal">Close</button>
				 </div>
				   `;

                        // Append overlay + popup
                        $('body').append(overlayHtml).append(popupHtml);

                        // Close button handler
                        $('#closePopup, #customOverlay').on('click', function () {
                            $('#customOverlay, #customPopup').remove();
                        });

                        document.querySelector(".popupExisting").innerHTML = renderExisting();
                        document.querySelector(".popupNew").innerHTML = renderNew();
                        document.querySelector(".popupBill").innerHTML = renderOfferUI();
                        // Check for services sowmya
                        if ($('#popupExisting').children().length === 0) {
                            $('#popupExisting').html('<p>No existing services added</p>');
                        }
                        if ($('#popupNew').children().length === 0) {
                            $('#popupNew').html('<p>No new services added</p>');
                        }
                        //end
                    } //else
                });
                //Remove All new services button :Jeet
                $('#rem-all-serv-btn').off('click').on('click', function () {
                    var newServiceCount = scJson.QuoteHeader.RootItem.length;
                    if (newServiceCount > 0) {
                        scJson.QuoteHeader.RootItem = [];
                        $('#vha-scj-New-services .cart-container').remove();
                        //Marvin: Added to disable Configure Selected when item is remove to cart
                        $(".vha-scj-step3-cfg-slcd-serv").addClass("btnDisabled");
                        //Jeeten
                        //calcServiceTotal(`cart-container-` + sId);
                        calcTotalCharges();
                    } else {
                        alert("There are no services in the cart to remove");
                    }
                    manageCartButtons("removeNewServices");
                    //dhana
                    if (SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Account Id")) {
                        updEquipmentLimitCheck = updatedEquipmentLimitCheck("removeNewServices");
                        $(`.vha-scj-tabs-cont-main .validation-warning-box`).addClass("displaynone");
                    }
                });

                // sort devices
                $('#vha-scj-sort-devices').on('change', function () {
                    var selectedValue = $(this).val();
                    //   console.log("Selected value:", selectedValue);
                    SortDevices(selectedValue);

                });
                //sort tablets
                $('#vha-scj-sort-tablets').on('change', function () {
                    var selectedValue = $(this).val();
                    //   console.log("Selected value:", selectedValue);
                    SortDevices(selectedValue);

                });
                // sorting accessories
                $('#vha-scj-sort-accessories').on('change', function () {
                    var selectedValue = $(this).val();
                    //   console.log("Selected value:", selectedValue);
                    SortDevices(selectedValue);

                });
                //sort wearbles
                $('#vha-scj-sort-wearbles').on('change', function () {
                    var selectedValue = $(this).val();
                    //   console.log("Selected value:", selectedValue);
                    SortDevices(selectedValue);

                });
                // sorting modems
                $('#vha-scj-sort-modem-fx').on('change', function () {
                    var selectedValue = $(this).val();
                    //   console.log("Selected value:", selectedValue);
                    SortDevices(selectedValue);

                });
                //$(".vha-scj-step1-nxt").on("click", function (e) {
                $(".siebui-icon-gotonextset").on("click", function (e) {
                    step1firstname = $('#vha-scj-step1-firstNameInput').val();
                    step2lastname = $('#vha-scj-step1-lastNameInput').val();
                    $(".vha-scj-allsteps").addClass("displaynone");
                    $(".vha-scj-siebelapplet1").addClass("displaynone");
                    $(".vha-scj-step2").removeClass("displaynone");
                    console.log(step1firstname);
                    console.log(step2lastname);
                    // create JSON structure
                    scJson = "";
                    jsonHandler('NewJson', {});
                    jsonHandler('Set-NewCustomer-NewService', {});
                });
                $('#vha-scj-step2-address, #vha-scj-step2-address-fixed').autocomplete({
                    source: function (request, response) {
                        var sResp = VHAAppUtilities.doSearchAddress(request, false);
                        $("a.siebui-icon-location").remove();
                        $(".ccNwkpar").remove();
                        SiebelApp.S_App.SetProfileAttr("URL1", "");
                        if (sResp != false) {
                            let response1 = (VHAAppUtilities.doSearchAddress(request, false));
                            //response1.push({id:"addressnotfound",value:"Can?t find address? Enter address manually",isButton: true});
                            response(response1);
                        } else {
                            response([]);
                        }
                        isQAS = "Y";
                    },
                    open: function () {
                        /* $('.ui-autocomplete').addClass('ssjautocomplete');
                        $('.ui-autocomplete li').addClass('ssjautocompleteli');
                        const menu = $('#vha-scj-step2-address').autocomplete('widget');
                        menu.find('li').addClass('ssjautocompleteli');
                        menu.find('li').addClass('ParagraphBody2');
                        menu.find('li:last-child').addClass('custom-ssjautocompleteli-item');*/
                        $(this).autocomplete('widget').addClass('ssjautocomplete');
                        $('.ui-autocomplete li').addClass('ssjautocompleteli');
                        const menu = $(this).autocomplete('widget');
                        menu.removeClass('ssjautocomplete');
                        menu.find('li').removeClass('ssjautocompleteli ParagraphBody2 custom-ssjautocompleteli-item');
                        menu.addClass('ssjautocomplete');
                        menu.find('li').addClass('ssjautocompleteli ParagraphBody2');
                        menu.find('li:last-child').addClass('custom-ssjautocompleteli-item');
                    },
                    minLength: 10,
                    select: function (event, ui) {
                        if (ui.item.id != "addressnotfound") {
                            $('.ssjautocomplete').removeClass('ssjautocomplete');
                            $("#maskoverlay").styleShow();
                            tssleep(30).then(() => {
                                sResp = VHAAppUtilities.getAddress(ui);
                                var this_t = this;
                                sAddr = this_t.value;
                                var SearchString = "[List Of Values.Type]='VHA_AUTO_COVRGE_CHK' AND [List Of Values.Active]='Y'";
                                var sLovFlg = VHAAppUtilities.GetPickListValues("", SearchString);
                                if (sLovFlg == "ON") {
                                    VHACovergaeCheck();
                                }
                                if (sResp != false) {
                                    var sAddrAllowedFlg = 'Y';
                                    $.map(sResp.address.properties, function (i, j) {
                                        if (j == "postal_delivery_type" && i != null && i != "") {
                                            sAddrAllowedFlg = 'N';
                                        }
                                    });
                                    if (sAddrAllowedFlg == "Y") {
                                        var NBNLoc = "";
                                        addrResp = sResp;
                                        TriggerNBNAddress();
                                    } else {
                                        alert("Invalid Address Type. Address must have type as Street or Rural.");
                                        return false;
                                    }
                                }
                                $('.resultfordividertop').show(); // added by vinay
                                $('.coveragecheckresultscontainer').show(); // added by vinay
                                $('#mobileresultfound').addClass('displaynone'); // added by vinay
                                $('#fixedwirelessresultfound').addClass('displaynone'); // added by vinay
                                $("#step2divider").addClass("displaynone");
                                $(".resultforcontainerparent").removeClass("displaynone");
                                //Mobile//
                                $("#mobileinitailtext").addClass("displaynone");
                                $(".Mobilecoverageresultcontainer").removeClass("displaynone");
                                //Fixed//
                                $("#fixedinitailtext").addClass("displaynone");
                                $(".fixedcoverageresultcontainer").removeClass("displaynone");
                                //FixedWirelsess//
                                $("#fixedwirelessinitailtext").addClass("displaynone");
                                $(".fixedwirelesscoverageresultcontainer").removeClass("displaynone");
                                $('#resultforvalue').text(sAddr);
                                coveragecheckstatus = "Done";
                                $(".vha-fixed-result-container").removeClass("displaynone"); // vinay: for fixed
                                $(".vha-coverage-address-fx").addClass("displaynone"); // vinay: for fixed
                                $('#fixedcoveragecheckaddress').text(sAddr); // vinay: for fixed

                            });
                        } else {
                            alert("View navigation need to be configured");
                        }
                    }
                }).data("ui-autocomplete")._renderItem = function (ul, item) {
                    if (item.isButton) {
                        return $('<li>')
                        .append('<button class="autocomplete-button-item">' + item.value + '</button>')
                        .appendTo(ul);
                    } else {
                        return $('<li>')
                        .append('<div>' + item.value + '</div>')
                        .appendTo(ul);
                    }
                };
                $(".vha-scj-step2-nxt").on("click", function (e) {
                    $(".vha-scj-allsteps").addClass("displaynone");
                    $(".vha-scj-step3").removeClass("displaynone");
                    //Marvin: Added to not create empty scJSon for Quote Resume and after Prod Config
                    if (sProdConId !== sQuoteId) {
                        // create JSON structure
                        scJson = "";
                        jsonHandler('NewJson', {});
                        let journeytype = SiebelApp.S_App.GetProfileAttr("JourneyType");
                        if (journeytype === 'Upgrade' || journeytype === 'RPC' || journeytype === 'Connect')
                            jsonHandler('Set-ExistingCustomer-NewService', {});
                        else
                            jsonHandler('Set-NewCustomer-NewService', {});

                    } else {
                        let Temp_scJson = JSON.parse(JSON.stringify(OriginalJSON()));
                        currentRLI = [];
                        currentRLI.push(Temp_scJson.QuoteHeader.RootItem[0]);
                        currentRLI[0].Mode = "Edit";
                        currentRLI[0].Action = "Existing";
                        currentRLI[0].SrvType = "Upgrade Service";
                    }
                    if (coveragecheckstatus != "Done") {
                        //MobileCoverage
                        $('#mobilecoveragecheckaddressId').text("Coverage check not yet performed.");
                        $('#mobilecoveragecheckstep3resulttittleId').text("Click search an address to perform coverage check.");
                        $(".mobilecoveragecheckstep3resulticons").addClass("displaynone");
                        //FixedCoverage
                        $('.fixedcoveragecheckaddress').text("Coverage check not yet performed.");
                        $('.fixedcoveragecheckstep3resulttittle').text("Click search an address to perform coverage check.");
                        $(".fixedcoverageresultcontainer").addClass("displaynone");
                        $("#fixedconntactionstatus").addClass("displaynone");
                        $(".fixedwirelesscoverage").addClass("displaynone");

                    }
                    if (coveragecheckstatus == "Done") {
                        if (sAddr != "") {
                            $('#mobilecoveragecheckaddressId').text(sAddr); // added by vinay kumar
                            $('#fixedcoveragecheckaddress').text(sAddr);
                        } else if (selectedBA != "") {
                            $('#mobilecoveragecheckaddressId').text(selectedBA); // added by vinay kumar
                            $('#fixedcoveragecheckaddress').text(selectedBA);
						    let serviceaddrcheck = selectedBA.includes("Service Address");
							if(serviceaddrcheck){
								$('.mobilecoveragechecktitlefx').text("Service address coverage");
								$('#resultforfx').text("Service address");
								var fixedservaddr = selectedBA.substring(0, selectedBA.indexOf("(")).trim();
								$('#fixedcoveragecheckaddress').text(fixedservaddr);
								$('.searchanotheraddrsfx').hide();
							}
							else {
								$('#fixedcoveragecheckaddress').text(selectedBA);
							}
                        } else {
                            $('#mobilecoveragecheckaddressId').text(sManualAddr); // added by vinay kumar
                            $('#fixedcoveragecheckaddress').text(sManualAddr);
                        }
                        $('.fixedcoveragecheckstep3resulttittle').addClass('displaynone');
                        if (remaininglines == 0) {
                            $("#noresultfounds3").removeClass("displaynone");
                        }
                        if (remaininglines >= 1 && remaininglines <= 3) {
                            $("#resultfounds3").removeClass("displaynone");
                            if (remaininglines == 1) {
                                $('#remaininglines').text(+remaininglines + " remaining line");
                            } else {
                                $('#remaininglines').text(+remaininglines + " remaining lines");
                            }
                        }
                    }

                    //fetch devices
                    $("#loadingIcon").show();

                    getDeviceData();

                    //Render Customer Details section: Jeeten
					//Jeeten: 7-jan-2025: CM-6394
					if($('#vha-scj-Existing-services .cart-container').length == 0){
						if (SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Account Id")) {
	                        $('#vha-scj-Existing-services').parent().removeClass("displaynone");
	                        //fetchCustomerDetails(SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Parent Order Form Applet'].GetBusComp().GetFieldValue("Account Id"));
	                        //Render Existing Services section: Jeeten
	                        fetchExistingServices(SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Parent Order Form Applet'].GetBusComp().GetFieldValue("Billing Account Number"));
	                    } else {
	                        fetchCustomerDetails();
	                        $('#vha-scj-Existing-services').parent().addClass("displaynone");
	                    }
					}
                    

                    //dhana :Overdue Account Validation
                    if (SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Billing Account Status") === "Overdue") {
                        // display the overdue validation msg
                        $(`#vha-ssj-warning`).removeClass('displaynone');
                        $(`#vha-ssj-warning`).html(`<div class="header-validations-warning-box">
							<span class="warning-icon">
								<img src="images/custom/vha-scj-warningIcon_10_10.svg"/>
							</span>
							<span class="warning-text">This customer currently has an overdue Billing Account. Additional Connects or other sales transactions cannot be processed until the Billing Account status is returned to Active. 
							</span>
						</div>`);
                    }
                    //call wf for device care
                    DeviceCareWF();
                    //default brand is apple
                    filteredDevices = DevicesGrouped; /*sowmya-6340*/
                    //SortDevices("priceLow");
                    $('.scj-filtermobiles').prop('checked', true);
                    // $('.scj-filtermobiles[value="Apple"]').prop("checked", true);
                    //CreateDeviceTiles(filteredDevices, "mobile");
                    MobilecurrentIndex = 0;
                    updateCarousel('mobile', MobilecurrentIndex);

                    $("#loadingIcon").hide();
                    //Marvin: Reset Quote Resume and Prod Config Identifier
                    sProdConId = "";
                    resumeQuote = "";
                    SiebelApp.S_App.SetProfileAttr("FromResumeQuote", "N");
                });

                // Render Existing Services UI: Jeeten
                function fetchExistingServices(billAccId) {
                    const CustDetails = VHAAppUtilities.ExistingCustdeatilsWF(billAccId); //"230004556"
                    const resultSetBS = CustDetails?.GetChildByType("ResultSet");
                    if (resumeQuote === "Y") {
                        fetch_cust_detail(resultSetBS);
                        renderExistingService();
                    } else {
                        const finalOutput = resultSetBS?.childArray?.[0]?.childArray?.[0]?.childArray?.[0]?.childArray?.[0];
                        let Jsonresult = VHAAppUtilities.psToJSON(finalOutput);
                        //let Jsonresult = VHAAppUtilities.propertySetToJson(finalOutput);
                        SiebelApp.S_App.ext = Jsonresult;
                        if (Jsonresult) {
                            //scJson.QuoteHeader.ExistingServices.push(Jsonresult.MSISDNDetails);
                            if (!Array.isArray(Jsonresult.MSISDNDetails)) {
                                scJson.QuoteHeader.ExistingServices.push([Jsonresult.MSISDNDetails]);
                            } else {
                                scJson.QuoteHeader.ExistingServices.push(Jsonresult.MSISDNDetails);
                            }
                            fetch_cust_detail(resultSetBS);
                            renderExistingService();
                        }
                    }

                };

                //renderExistingService :Jeeten
                function renderExistingService() {
                    console.log("Exist JOSN: ", scJson.QuoteHeader.ExistingServices);
                    $.map(scJson.QuoteHeader.ExistingServices[0], serv => {
						const isOutOfMarket = String(serv.OutOfMarket).trim().toUpperCase() === "Y";		
						const outOfMarketHtml = isOutOfMarket? `<div class="vha-oom-container"><div class="vha-out-of-market">
								<img src="images/custom/vha-scj-warningIcon_10_10.svg" alt="img" class = "image-warning">
								</div><span class="vha-oom-text">Out of market</span></div>`: '';
                        let container = "";
                        container = `<div class="cart-container" id="cart-container-` + serv.MSISDN + `">
							<div class="serv-status" id="serv-status">Currently editing</div>
							<div class="serv-status1 displaynone" id="serv-status1">Edited</div>
							<div class="vha-ssj-Unchanged-title" id="vha-unchanged-status">Unchanged</div>
							<div class="cart-items-container">
								<div class="item-header d-flex">
									<span class="header-text font-weight-bold mt-2">` + (serv.MSISDN) + `</span>
									${outOfMarketHtml}
									<span class="vha-active">
									<img src="images/custom/menu-icons/green_tick_24x24.svg" alt="img" class="green-tick header-icon cart-icon">
									<span class="vha-edited-txt pl-1 mr-auto">Edited</span></span>
									<span id="vha-service-cost-` + serv.MSISDN + `" class="vha-service-cost float-right font-weight-bold mt-2"></span>
									</div>
									<div class="sec-container" style="">
										<div id="prod-list-` + serv.MSISDN + `" class="prod-list">`;

                        if (serv.ListOfRatePlan) {
                            if (serv.ListOfRatePlan.RatePlan) {
                                if (serv.ListOfRatePlan.RatePlan.Name) {
                                    container += `<div id="prod" class="prod plan row">
											<span class="vha-phone-img"><img src="${serv.SiebelProdType === "Voice"? VHAAppUtilities.GetDeviceIcon("plan") : VHAAppUtilities.GetDeviceIcon("wifi")}" alt="img" class="header-icon cart-icon mr-3"> </span>
													<span class="item propotion">` + serv.ListOfRatePlan.RatePlan.Name + `<br><div class="vha-prop-n">` + serv.Proposition + `</div></span>
													<span class="item-list-price toAdd">$` + (serv.ListOfRatePlan.RatePlan.RecurringCharge == "0.00" ? "00.00" : parseFloat(serv.ListOfRatePlan.RatePlan.RecurringCharge).toFixed(2)) + `</span>
												</div>`;
                                }
                            }
                        }
                        $.map(serv.ListOfAssetLineItemGPP, function (dev) {
                            /*if (dev.Name) {
                            container += `<div id="prod" class="prod mobile row">
                            <img src="` + VHAAppUtilities.GetDeviceIcon("mobile") + `" alt="img" class="header-icon cart-icon mr-3">
                            <span class="item">` + dev.Name + `</span>
                            <span class="item-list-price toAdd">$` + parseFloat(dev.RecurringCharge).toFixed(2) + `</span>
                            </div>`;
                            }*/
                            // Check if dev is an array
                            if (Array.isArray(dev)) {
                                dev.forEach(item => {
                                    if (item.Name) {
                                        container += `<div id="prod" class="prod mobile row">
										<img src="` + VHAAppUtilities.GetDeviceIcon("mobile") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + item.Name + `</span>
										<span class="item-list-price toAdd">$` + parseFloat(item.RecurringCharge).toFixed(2) + `</span>
									</div>`;
                                    }
                                });
                            } else {
                                if (dev.Name) {
                                    container += `<div id="prod" class="prod mobile row">
							<img src="` + VHAAppUtilities.GetDeviceIcon("mobile") + `" alt="img" class="header-icon cart-icon mr-3">
								<span class="item">` + dev.Name + `</span>
								<span class="item-list-price toAdd">$` + parseFloat(dev.RecurringCharge).toFixed(2) + `</span>
							</div>`;
                                }
                            }
                        });
                        if (serv.ListOfAssetLineItemAPPSD) {
                            $.map(serv.ListOfAssetLineItemAPPSD.AssetLineItemAPPSD, function (SD) {
                                if (SD.Name) {
                                    container += `<div id="prod" class="prod row">
										<img src="` + VHAAppUtilities.GetDeviceIcon("secdevice") + `" alt="img" class="header-icon cart-icon mr-3">
											<span class="item">` + SD.Name + `</span>
											<span class="item-list-price toAdd">$` + parseFloat(SD.RecurringCharge).toFixed(2) + `</span>
										</div>`;
                                }
                            });
                        };
                        if (serv.ListOfAssetLineItemAPPAcc) {
                            $.map(serv.ListOfAssetLineItemAPPAcc.AssetLineItemAPPAcc, function (SD) {
                                if (SD.Name) {
                                    container += `<div id="prod" class="prod row">
										<img src="` + VHAAppUtilities.GetDeviceIcon("secdevice") + `" alt="img" class="header-icon cart-icon mr-3">
											<span class="item">` + SD.Name + `</span>
											<span class="item-list-price toAdd">$` + parseFloat(SD.RecurringCharge).toFixed(2) + `</span>
										</div>`;
                                }
                            });
                        };

                        $.map(serv.ListOfPackItem, function (off) {
                            if (off.Name) {
                                container += `<div id="` + serv.MSISDN + `_` + off.ProductId + `" class="prod row">
									<img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + off.Name + `</span>
										<span class="item-list-price toAdd">$` + parseFloat(off.RecurringCharge).toFixed(2) + `</span>
									</div>`;
                            }
                        });

                        $.map(serv.ListOfBonusItem, function (off) {
                            var sBonusItem = serv.ListOfBonusItem.BonusItem;
                            if (sBonusItem.length > 0) {
                                $.each(sBonusItem, function (id, sBonusItem) {
                                    container += `<div id="` + serv.MSISDN + `_` + sBonusItem.ProductId + `" class="prod row"><img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3"><span class="item">` + sBonusItem.Name + `</span><span class="item-list-price toSubtract">$` + parseFloat(sBonusItem.RecurringCharge).toFixed(2) + `</span></div>`;
                                });
                            } else {
                                container += `<div id="` + serv.MSISDN + `_` + sBonusItem.ProductId + `" class="prod row"><img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3"><span class="item">` + sBonusItem.Name + `</span><span class="item-list-price toSubtract">$` + parseFloat(sBonusItem.RecurringCharge).toFixed(2) + `</span></div>`;
                            }
                        });
                        $.map(serv.ListOfCreditItem, function (off) {
                            var sCredititem = serv.ListOfCreditItem.CreditItem;
                            if (sCredititem.length > 0) {
                                $.each(sCredititem, function (id, sCredititem) {
                                    container += `<div id="` + serv.MSISDN + `_` + sCredititem.ProductId + `" class="prod row">
									<img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + sCredititem.Name + `</span>
										<span class="item-list-price toSubtract">$` + parseFloat(sCredititem.RecurringCharge).toFixed(2) + `</span>
									</div>`;
                                });
                            } else {
                                container += `<div id="` + serv.MSISDN + `_` + sCredititem.ProductId + `" class="prod row">
									<img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + sCredititem.Name + `</span>
										<span class="item-list-price toSubtract">$` + parseFloat(sCredititem.RecurringCharge).toFixed(2) + `</span>
									</div>`;
                            }
                        });

                        $.map(serv.ListOfDeviceDiscountItem, function (off) {
                            var sDeviceDiscountItem = serv.ListOfDeviceDiscountItem.DeviceDiscountItem;
                            if (sDeviceDiscountItem.length > 0) {
                                $.each(sDeviceDiscountItem, function (id, sDeviceDiscountItem) {
                                    container += `<div id="` + serv.MSISDN + `_` + sDeviceDiscountItem.ProductId + `" class="prod row">
									<img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3">
							<span class="item">` + sDeviceDiscountItem.Name + `</span>
							<span class="item-list-price toSubtract">$` + parseFloat(sDeviceDiscountItem.RecurringCharge).toFixed(2) + `</span>
							</div>`;
                                });
                            } else {
                                container += `<div id="` + serv.MSISDN + `_` + sDeviceDiscountItem.ProductId + `" class="prod row">
							<img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3">
							<span class="item">` + sDeviceDiscountItem.Name + `</span>
							<span class="item-list-price toSubtract">$` + parseFloat(sDeviceDiscountItem.RecurringCharge).toFixed(2) + `</span>
									</div>`;
                            }
                        });
						//vinay added for fixed line items.
						$.map(serv.ListOfFixedDeviceDetails, function (off) {
							var sFixdevice = serv.ListOfFixedDeviceDetails.FixedDeviceDetails;
							if (sFixdevice.length > 0) {
								$.each(sFixdevice, function (id, sFixdevice) {
								container += `<div id="` + serv.MSISDN + `_` + sFixdevice.ProductId + `" class="prod row">
										<img src="`+VHAAppUtilities.GetDeviceIcon("usb")+`" alt="img" class="header-icon cart-icon mr-3">
											<span class="item">` + sFixdevice.Name + `</span>
											<span class="item-list-price toSubtract">$` + parseFloat(sFixdevice.RecurringCharge).toFixed(2) + `</span>
										</div>`;
									});
							}
							else{
								container += `<div id="` + serv.MSISDN + `_` + sFixdevice.ProductId + `" class="prod row">
										<img src="`+VHAAppUtilities.GetDeviceIcon("usb")+`" alt="img" class="header-icon cart-icon mr-3">
											<span class="item">` + sFixdevice.Name + `</span>
											<span class="item-list-price toSubtract">$` + parseFloat(sFixdevice.RecurringCharge).toFixed(2) + `</span>
										</div>`;
							}
						});
						$.map(serv.ListOfSpeedBoost, function (off) {
							var sSpeedboost = serv.ListOfSpeedBoost.SpeedBoost;
							if (sSpeedboost.length > 0) {
								$.each(sSpeedboost, function (id, sSpeedboost) {
								container += `<div id="` + serv.MSISDN + `_` + sSpeedboost.ProductId + `" class="prod row">
										<img src="`+VHAAppUtilities.GetDeviceIcon("speed")+`" alt="img" class="header-icon cart-icon mr-3">
											<span class="item">` + sSpeedboost.Name + `</span>
											<span class="item-list-price toSubtract">$` + parseFloat(sSpeedboost.RecurringCharge).toFixed(2) + `</span>
										</div>`;
									});
							}
							else{
								container += `<div id="` + serv.MSISDN + `_` + sSpeedboost.ProductId + `" class="prod row">
										<img src="`+VHAAppUtilities.GetDeviceIcon("speed")+`" alt="img" class="header-icon cart-icon mr-3">
											<span class="item">` + sSpeedboost.Name + `</span>
											<span class="item-list-price toSubtract">$` + parseFloat(sSpeedboost.RecurringCharge).toFixed(2) + `</span>
										</div>`;
							}
						});
						//vinay ended here for fixed line items.

                        $.map(serv.ListOfMSPDiscount, function (off) {
                            if (off.Name) {
                                container += `<div id="prod" class="prod row exmsp">
									<img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + off.Name + `</span>
										<span class="item-list-price toSubtract">$` + parseFloat(off.RecurringCharge).toFixed(2) + `</span>
									</div>`;
                            }
                        });
                        $.map(serv.ListOfCreditItem, function (off) {
                            if (off.ProductName) {
                                container += `<div id="` + serv.MSISDN + `_` + off.ProductId + `" class="prod row">
									<img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + off.ProductName + `</span>
										<span class="item-list-price toSubtract">$` + (off.GPI == "Credit" ? parseFloat(off.Credit).toFixed(2) : off.GPI == "Loyalty" ? parseFloat(off.Loyalty).toFixed(2) : off.GPI == "Bonus Data" ? 0 : "") + `</span>
									</div>`;
                            }
                        });

                        closer = `</div><div id="vha-existing-box-` + serv.MSISDN + `" class="vha-existing-box"></div>
									<div id="item-cust-sec` + serv.MSISDN + `" class="item-cust-sec row">
										<button id="item-EEF-btn-` + serv.MSISDN + `" class="item-EEF-btn" assetid =` + serv.AssetId + `>View EEF</button>
										<div class="item-edit-sec row">
										<button data-id="` + serv.MSISDN + `" id="item-edit-btn-` + serv.MSISDN + `" class="item-edit-btn" assetintid =` + serv.AssetIntegId + ` assetid =` + serv.AssetId + ` etcamnt="` + serv.ETC + `">Edit</button>
										<select id="opt-drop` + serv.MSISDN + `" class="opt-drop">
											<option selected disabled value=""></option>			  
											<option value="configureservice">Configure service</option>
											<option value="applypromocode" class="apply-promo">Apply promocode</option>
											<option value="removepromocode" id ="rempromo-` + serv.MSISDN + `" class="remove-promo">Remove promocode</option>
											<option value="removeallchanges">Remove all changes</option>
										</select>
									</div></div>
								</div>
							</div>
						</div>`
                            //Marvin: with customize option
                            //closer = `</div><div id="vha-existing-box-` + serv.MSISDN + `" class="vha-existing-box"></div><div id="item-cust-sec` + serv.MSISDN + `" class="item-cust-sec row"><button id="item-EEF-btn-` + serv.MSISDN + `" class="item-EEF-btn">View EEF</button><div class="item-edit-sec row"><button data-id="` + serv.MSISDN + `" id="item-edit-btn-` + serv.MSISDN + `" class="item-edit-btn">Edit</button><select id="opt-drop` + serv.MSISDN + `" class="opt-drop"><option selected disabled value=""></option><option value="customize" disabled="disabled">Customize</option><option value="remove">Remove</option></select></div></div></div></div></div>

                            container = container + closer;

                        $('#vha-scj-Existing-services #vha-price-section').before(container);
                        serv.CartStatus = "existing";
                        serv.Action = "";
                        serv.Mode = "";

                        container = "";
                        calcExtServiceTotal(`cart-container-` + serv.MSISDN);
                        calcServiceTotal(`cart-container-` + serv.MSISDN);
                        //Navya: view EEF
                        $('.item-EEF-btn').off('click').on('click', function () {
                            var vhaAssetId = $(this).attr('assetid');
                            SiebelApp.S_App.SetProfileAttr("vha_assetId", vhaAssetId);
                            $('[aria-label="Asset Form Applet:Display EEF & MPP"]').trigger("click"); //dhana changed title
                            setTimeout(function () {
                                $('span.ui-dialog-title:contains("EEF and MPP")').parent().parent().addClass('vha-parent-eef-div'); // added by vinay kumar ///dhana changed title
                                $('span.ui-dialog-title:contains("EEF and MPP")').addClass('vha-title-span'); //dhana changed title
                                $('.vha-title-span').hide();
                            }, 2000);
                        });

                        $('.item-header').off('click').on('click', function () {
                            const Accrbody = $(this).next('.sec-container');
                            const Accrarrow = $(this).find('.arrow-icon');
                            Accrbody.slideToggle("slow");
                            Accrarrow.toggleClass('rotate');
                        });
                        $('#item-edit-btn-' + serv.MSISDN).off('click').on('click', function () {
                            let sId = $(this).attr('data-id');
                            //var servName = $(this).closest('.cart-items-container').find(".header-text").html();
                            $.map(scJson.QuoteHeader.ExistingServices[0], function (i) {
                                if (i.MSISDN == sId) {
                                    var curStatus = "existing"; //i.CartStatus;
                                    i.CurrentCartStatus = "UpdateinProgress"; //dhana
                                    //i.CartStatus = "UpdateinProgress";
                                    $("#cart-container-" + sId).addClass('editing');
                                    $('.cart-container.editing .vha-ssj-Unchanged-title').hide(); /*sowmya-6342*/
                                    //$('.cart-container-editing').closest('.cart-container').prepend('<h2 class="currently-editing">Currently editing</h2>');
                                    //expose message in left pane
                                    $('#vha-ssj-view-tittle').text("Edit service");
                                    $(".vha-scj-st3-tabs").addClass("VHAIGNDisplayNone"); // added by vinay
                                    $('#vha-msg-ln').removeClass("displaynone").removeClass("vha-msg-update");
                                    $('#vha-msg-ln #vha-msg-title').html(`<img src="images/custom/menu-icons/infoIconTooltip_filled.svg" alt="img" class="header-icon cart-icon">
								<span class="vha-msg-itm">You are editing <strong class="ml-1">${serv.MSISDN}</strong></span>
								<span id="vha-edit-lnk" service-name="` + serv.MSISDN + `" data-id="` + i.MSISDN + `" data-status="` + curStatus + `" etcamnt="` + i.ETC + `" assetIntId= "` + i.AssetIntegId + `" class="vha-edit-lnk float-right">Cancel editing</span>`);
                                    $('#vha-message-box').html('<li>' + serv.ListOfRatePlan.RatePlan.Name + " - " + i.Proposition + '</li>');
                                    let status = $('#vha-edit-lnk').attr('data-status');

                                    //disable buttons: jeeten
                                    const buttons = document.querySelectorAll(".vha-scj-cart-summary button");
                                    buttons.forEach(button => {
                                        button.disabled = true;
                                    });
                                    //dhana
                                    const selectElement = document.querySelectorAll(".opt-drop");
                                    selectElement.forEach(select => {
                                        select.classList.add("disabled-select");
                                    });
									//vinay: fixed module
									/*if (i.SiebelProdType != "Voice"){
										$('.mobilecoveragechecktitle').text("Service address coverage");
										$('#resultfor').text("Service address");
										$('.searchanotheraddrsfx').hide();
									}*/

                                    //hari : edit click update service
                                    currentRLI[0].SrvType = "Upgrade Service";
                                    getDeviceData();
                                    filteredDevices = DevicesGrouped; /*sowmya-6340*/
                                    $('.scj-filtermobiles').prop('checked', true);
                                    //$('.scj-filtermobiles[value="Apple"]').prop("checked", true);
                                    //CreateDeviceTiles(filteredDevices, "mobile");
                                    MobilecurrentIndex = 0;
                                    updateCarousel('mobile', MobilecurrentIndex);
                                    $(`.vha-scj-mobiletab .current-plan-warning-box`).addClass("displaynone");

                                    //reset Tablets
                                    filteredTablets = Tabletdata; /*sowmya-6340*/
                                    $('.scj-filtertablets').prop('checked', true);
                                    //$('.scj-filtertablets[value="Apple"]').prop("checked", true);
                                    //CreateDeviceTiles(filteredTablets, "tablet");
                                    TabletcurrentIndex = 0;
                                    updateCarousel('tablet', TabletcurrentIndex);
                                    $(`.vha-scj-tablets-tab .current-plan-warning-box`).addClass("displaynone");

                                    $('.vha-scj-st3-mb-devicestabs input[type="text"]').val('');
                                    $('.vha-scj-shipp-postal-chckbx').prop('checked', false);

                                    filteredExistingServices = scJson.QuoteHeader.ExistingServices[0].filter(obj => obj.MSISDN === serv.MSISDN)[0];

                                    if (filteredExistingServices.SiebelProdType === 'Voice') {
                                        $(`.availableplansheadingcontainer1[data-device="mobile"] .current-plan`).removeClass("displaynone");
                                        $(`.availableplansheadingcontainer1[data-device="mobile"] .current-plan-toggle-switch`).removeClass("displaynone");
                                        //$(`.availableplansheadingcontainer1[data-device="mobile"] .availableplans .current-plancontainer .plandetailsitemsmain .stockStatus`).addClass("displaynone");
                                    }
                                    if (filteredExistingServices.SiebelProdType === 'MBB') {
                                        $(`.availableplansheadingcontainer1[data-device="tablet"] .current-plan`).removeClass("displaynone");
                                        $(`.availableplansheadingcontainer1[data-device="tablet"] .current-plan-toggle-switch`).removeClass("displaynone");
                                        //$(`.availableplansheadingcontainer1[data-device="tablet"] .availableplans  .current-plancontainer .plandetailsitemsmain .stockStatus`).addClass("displaynone");
                                    }
                                    //payout device bs
                                    let payoutArr;
                                    try {
                                        let bsRespCheck1 = SiebelApp.S_App.GetService("VF BS Process Manager");
                                        let psInputs1 = SiebelApp.S_App.NewPropertySet();
                                        let psOutputs1 = SiebelApp.S_App.NewPropertySet();
                                        psInputs1.SetProperty("Service Name", "VHA SSJ Generic Utility Service");
                                        psInputs1.SetProperty("Method Name", "DevicePayoutDetails");
                                        psInputs1.SetProperty("AssetId", filteredExistingServices.AssetId); // This is Root Asset Id
                                        psOutputs1 = bsRespCheck1.InvokeMethod("Run Process", psInputs1);
                                        payoutArr = psOutputs1.GetChildByType('ResultSet').GetChildByType('SiebelMessage').childArray

                                    } catch (e) {
                                        //console.error(e.toString());
                                    }
                                    //devices highlight
                                    if (filteredExistingServices.SiebelProdType === 'Voice') {
                                        if (filteredExistingServices.ListOfAssetLineItemGPP.AssetLineItemGPP) {
                                            let assetData = filteredExistingServices.ListOfAssetLineItemGPP.AssetLineItemGPP;
                                            const AssetArr = Array.isArray(assetData) ? assetData : [assetData];
                                            const mobileTab = $('.carosuel-main[data-id="mobile"]');
                                            const toggle = mobileTab.find('.current-plan-toggle-switch');
                                            toggle.removeClass('displaynone');
                                            const $cardsContainer = mobileTab.find('.ssj-existing-ser-info-cards');

                                            $cardsContainer.empty();

                                            AssetArr.forEach((item, index) => {
                                                const name = item.Name;
                                                const price = item.RecurringCharge;
                                                const IntegrationId = item["Prod Integration Id"];

                                                // Check payout eligibility
                                                let matcheddevice = payoutArr.filter((obj) => obj.propArray.IntegrationId === IntegrationId);

                                                // Prepare checkbox attributes and styles BEFORE appending
                                                let checkboxAttr = "";
                                                let extraStyle = "";
                                                if (matcheddevice.length > 0) {
                                                    const amount = matcheddevice[0].propArray.RemainingBalanceIncGST || "0";
                                                    checkboxAttr = `data-payoutAmt="${amount}"`;
                                                    extraStyle = 'style="pointer-events:auto;opacity:1;"'; // Enabled
                                                } else {
                                                    checkboxAttr = "disabled";
                                                    extraStyle = 'style="pointer-events:none;opacity:0.5;"'; // Disabled
                                                }

                                                // Build card HTML with correct checkbox state

                                                const html = `
											  <div class="ssj-existing-ser-info-container">
												<div class="ssj-existing-ser-info-subheading">${item.Brand || "Brand name"}</div>
												<div class="ssj-existing-ser-info-product-description">${name}</div>
												<div class="ssj-existing-ser-info-price-info">$${price}/mo</div>
												<div class="ssj-existing-ser-info-checkbox-container">
												  <input type="checkbox"
														 id="payOutDevice_${index}"
														 class="ssj-payOutDevice"
														 ${checkboxAttr}
														 ${extraStyle}
														 data-name="${name || ''}"
														 data-integrationId="${IntegrationId || ''}">
												  <label for="payOutDevice_${index}">Pay out device</label>
												</div>
												<div class="ssj-dashed-hr"></div>
											  </div>
											`;

                                                $cardsContainer.append(html);
                                            });

                                        }
                                        //$(`.carosuel-main[data-id="mobile"] .vha-scj-carousel`).empty(); //dhana
                                        $('#vha-scj-stp3-mobiles-tab').trigger('click'); //dhana
                                    }

                                    if (filteredExistingServices.SiebelProdType === 'MBB') {
                                        if (filteredExistingServices.ListOfAssetLineItemGPP.AssetLineItemGPP) {
                                            let assetData = filteredExistingServices.ListOfAssetLineItemGPP.AssetLineItemGPP;
                                            const AssetArr = Array.isArray(assetData) ? assetData : [assetData];
                                            const tabletTab = $('.carosuel-main[data-id="tablet"]');
                                            const toggle = tabletTab.find('.current-plan-toggle-switch');
                                            toggle.removeClass('displaynone');
                                            const $cardsContainer = tabletTab.find('.ssj-existing-ser-info-cards');

                                            $cardsContainer.empty();

                                            AssetArr.forEach((item, index) => {
                                                const name = item.Name;
                                                const price = item.RecurringCharge;
                                                const IntegrationId = item["Prod Integration Id"];

                                                // Check payout eligibility
                                                let matcheddevice = payoutArr.filter((obj) => obj.propArray.IntegrationId === IntegrationId);

                                                // Prepare checkbox attributes and styles BEFORE appending
                                                let checkboxAttr = "";
                                                let extraStyle = "";
                                                if (matcheddevice.length > 0) {
                                                    const amount = matcheddevice[0].propArray.RemainingBalanceIncGST || "0";
                                                    checkboxAttr = `data-payoutAmt="${amount}"`;
                                                    extraStyle = 'style="pointer-events:auto;opacity:1;"'; // Enabled
                                                } else {
                                                    checkboxAttr = "disabled";
                                                    extraStyle = 'style="pointer-events:none;opacity:0.5;"'; // Disabled
                                                }

                                                // Build card HTML with correct checkbox state

                                                const html = `
												  <div class="ssj-existing-ser-info-container">
													<div class="ssj-existing-ser-info-subheading">${item.Brand || "Brand name"}</div>
													<div class="ssj-existing-ser-info-product-description">${name}</div>
													<div class="ssj-existing-ser-info-price-info">$${price}/mo</div>
													<div class="ssj-existing-ser-info-checkbox-container">
													  <input type="checkbox"
															 id="payOutDevice_${index}"
															 class="ssj-payOutDevice"
															 ${checkboxAttr}
															 ${extraStyle}
															 data-name="${name || ''}"
															 data-integrationId="${IntegrationId || ''}">
													  <label for="payOutDevice_${index}">Pay out device</label>
													</div>
													<div class="ssj-dashed-hr"></div>
												  </div>
												`;

                                                $cardsContainer.append(html);
                                            });

                                        }
                                        $(`.carosuel-main[data-id="tablet"] .vha-scj-carousel`).empty(); //dhana
                                        $('#vha-scj-stp3-tablets-tab').trigger('click'); //dhana
                                    }

                                    if (filteredExistingServices.OutOfMarket === "Y") {
                                        if (filteredExistingServices.SiebelProdType === 'Voice') {
                                            $(`.availableplansheadingcontainer1[data-device="mobile"] .current-plan-warning-box`).removeClass("displaynone");
                                            $(`.availableplansheadingcontainer1[data-device="mobile"] .current-plan-warning-box .warning-icon`).removeClass("displaynone");
                                            $(`.availableplansheadingcontainer1[data-device="mobile"] .current-plan-warning-box .warning-text`).text("Current plan is out of market.");
                                        }
                                        if (filteredExistingServices.SiebelProdType === 'MBB') {
                                            $(`.availableplansheadingcontainer1[data-device="tablet"] .current-plan-warning-box`).removeClass("displaynone");
                                            $(`.availableplansheadingcontainer1[data-device="tablet"] .current-plan-warning-box .warning-icon`).removeClass("displaynone");
                                            $(`.availableplansheadingcontainer1[data-device="tablet"] .current-plan-warning-box .warning-text`).text("Current plan is out of market.");
                                        }
                                    }

                                    //$('#vha-message-box').html('<li>' + i.ListOfRatePlan.RatePlan.Name + '</li>');
                                    $('#vha-edit-lnk').off('click').on('click', function () {
                                        let divId = $(this).attr('data-id');
                                        let curStatus = $(this).attr('data-status');
                                        $.map(scJson.QuoteHeader.ExistingServices[0], function (j) {
                                            if (j.MSISDN == divId) {
                                                j.CartStatus = curStatus;
                                                j.CurrentCartStatus = "existing"; //dhana
                                                $('#vha-msg-ln').addClass("displaynone");
                                                $('#cart-container-' + serv.MSISDN).removeClass("editing");
                                                $('.cart-container .vha-ssj-Unchanged-title').show(); /*sowmya-6342*/
                                                //switch button
                                                $('.vha-scj-step3-upd').addClass("displaynone");
                                                $('.vha-scj-step3-nxt').removeClass("displaynone");
                                                $('#vha-ssj-view-tittle').text("Add new service");
                                                $(".vha-scj-st3-tabs").removeClass("VHAIGNDisplayNone");
												
                                                ResetDeviceTiles();
                                                // reset plan tiles
                                                resetPlansTiles();
                                                const buttons = document.querySelectorAll(".vha-scj-cart-summary button");
                                                buttons.forEach(button => {
                                                    button.disabled = false;
                                                });
                                                //dhana
                                                const selectElement = document.querySelectorAll(".opt-drop");
                                                selectElement.forEach(select => {
                                                    select.classList.remove("disabled-select");
                                                });
                                            }
                                        });
                                    });
                                    //switch button
                                    $('.vha-scj-step3-upd').removeClass("displaynone");
                                    $('.vha-scj-step3-nxt').addClass("displaynone");

                                    //call function to highlight left side.
                                    let curretRootItem = scJson.QuoteHeader.ExistingServices[0].filter(obj => obj.MSISDN === sId)[0];
                                    /*if(curretRootItem){
                                    if(curretRootItem.DeviceItem.length > 0){
                                    let highlightedDevice = scJson.QuoteHeader.ExistingServices[0].filter(obj => obj.MSISDN === sId)[0].DeviceItem[0];
                                    let device = DevicesGrouped.filter(obj => obj.name === highlightedDevice.UI__Source_Product_Name);
                                    //CreateDeviceTiles(device,"mobile","highlightcard",highlightedDevice);
                                    }
                                    if(curretRootItem.TabletItem.length > 0){
                                    let highlightedDevice = scJson.QuoteHeader.ExistingServices[0].filter(obj => obj.MSISDN === sId)[0].TabletItem[0];
                                    let device = Tabletdata.filter(obj => obj.name === highlightedDevice.UI__Source_Product_Name);
                                    //CreateDeviceTiles(device,"tablet","highlightcard",highlightedDevice);
                                    }
                                    }
                                    //call function to higlight plan on left side.
                                    $(`.availableplans .availableplansdetailContainers`).removeClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone').find('.planCount').val(0);
                                    $(`.availableplans .vha-scj-select-plan`).text("Select").removeClass("selected-card-plan-btn");
                                    let currPlan = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === sId)[0];
                                    if(curretRootItem.DeviceItem.length > 0 || curretRootItem.TabletItem.length > 0 ){
                                    filterPlans = [...filterDevicePlans];
                                    if(curretRootItem.DeviceItem.length > 0){
                                    displayPlans(filterDevicePlans, "mobile");
                                    $(`.availableplans .availableplansdetailContainers[data-plan-code="${currPlan.PlanItem.Code}"]`).addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                                    $(` .availableplans .vha-scj-select-plan[data-plan-code="${currPlan.PlanItem.Code}"]`).text("Selected").addClass("selected-card-plan-btn");
                                    }
                                    if(curretRootItem.TabletItem.length > 0){
                                    displayPlans(filterDevicePlans, "tablet");
                                    $(`.availableplans .availableplansdetailContainers[data-plan-code="${currPlan.PlanItem.Code}"]`).addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                                    $(` .availableplans .vha-scj-select-plan[data-plan-code="${currPlan.PlanItem.Code}"]`).text("Selected").addClass("selected-card-plan-btn");
                                    }
                                    }
                                    else{
                                    filterPlans = [...jsonplans];
                                    if(currPlan.PlanItem.Name){
                                    const highlightedPlan = filterPlans.filter((data) => data.propArray.Plan_Code === currPlan.PlanItem.Code);
                                    displayPlans(jsonplans, "mobile");
                                    $(`.availableplans .availableplansdetailContainers[data-plan-code="${currPlan.PlanItem.Code}"]`).addClass("selected-card-plan").find('.mbPlanCounter').addClass('displaynone');
                                    $(` .availableplans .vha-scj-select-plan[data-plan-code="${currPlan.PlanItem.Code}"]`).text("Selected").addClass("selected-card-plan-btn");
                                    }
                                    }*/
                                }
                            });
                        });
                    })
                    //vinay: edit button auto click on upgrade msisdn services
                    msisdnNum = SiebelApp.S_App.GetProfileAttr("msisdn");
                    var buttons = document.querySelectorAll(".item-edit-btn");
                    buttons.forEach(function (button) {
                        var dataId = button.getAttribute("data-id");
                        if (dataId === msisdnNum) {
                            console.log("test");
                            button.click();
                        }
                    });
                    calcExtCharges(); //Jeeten dec-2025
                    //Marvin: Added for CM-5891
                    if (resumeQuote === "Y") {
                        checkUpgServiceOnLoad();
                    }
                    $(".vha-delivery-div").removeClass("displaynone");
                }

                function fetch_cust_detail(resultSet) {
                    var accountHolderFname = "";
                    var accountHolderLname = "";
                    var EquipmentLimitRemaining = "";
                    var ApprovedServices = "";
                    var CreditCheckStatus = "";
                    var ActiveServices = ""
                        if (resultSet != null) {
                            accountHolderFname = resultSet.GetProperty("FirstName");
                            accountHolderLname = resultSet.GetProperty("LastName");
                            EquipmentLimitRemaining = resultSet.GetProperty("RemainingEquipmentLimit");
                            EquipmentLimitRemaining = parseFloat(EquipmentLimitRemaining).toFixed(2);
                            remainingEquipmentLimitCheck = parseFloat(EquipmentLimitRemaining) || 0;
                            updEquipmentLimitCheck = parseFloat(EquipmentLimitRemaining) || 0;
                            /*sushma*/// sushma add new variables
                            var EquipmentLimitNum = parseFloat(EquipmentLimitRemaining);
                            if (isNaN(EquipmentLimitNum)) {
                                EquipmentLimitNum = 0;
                            }
                            EquipmentLimitRemaining = EquipmentLimitNum.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                            EquipmentLimitRemaining = "$" + EquipmentLimitRemaining;
                            /*end*/
                            ApprovedServices = resultSet.GetProperty("ApprovedServices");
                            CreditCheckStatus = resultSet.GetProperty("CreditCheckStatus");
                            ActiveServices = resultSet.GetProperty("ActiveServices");
                            var custHtml = `<div class="vha-cust-sec"><div class="vha-cust-details-sec"><div class="vha-cust-fields">Name </div><div class="vha-cust-f-vals">` + (accountHolderFname + "  " + accountHolderLname) + `</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Active services </div><div class="vha-cust-f-vals">` + ActiveServices + `</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Approved services </div><div class="vha-cust-f-vals">` + ApprovedServices + `</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Equipment limit remaining </div><div class="vha-cust-f-vals">` + EquipmentLimitRemaining + `</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Credit check status </div><div class="vha-cust-f-vals">` + CreditCheckStatus + `</div></div></div>`;
                            $('#vha-scj-cust-details').children().remove();
                            $('#vha-scj-cust-details').append(custHtml);
                        }
                }

                $("#vha-scj-step2-searchicon").on("click", function (e) {
                    /* $("#step2divider").addClass("displaynone");
                    $(".resultforcontainerparent").removeClass("displaynone");
                    //Mobile//
                    $("#mobileinitailtext").addClass("displaynone");
                    $(".Mobilecoverageresultcontainer").removeClass("displaynone");
                    //Fixed//
                    $("#fixedinitailtext").addClass("displaynone");
                    $(".fixedcoverageresultcontainer").removeClass("displaynone");
                    //FixedWirelsess//
                    $("#fixedwirelessinitailtext").addClass("displaynone");
                    $(".fixedwirelesscoverageresultcontainer").removeClass("displaynone");*/
                });

                $(".vha-scj-cancel-quote").on("click", function (e) {
                    $(".vha-scj-allsteps").addClass("displaynone");
                    $(".vha-scj-step1").removeClass("displaynone");
                });

                //tabs functionality  for mobile & fixed
                $("#vha-scj-stp3-mb-tab").on("click", function (e) {
                    if (blockIfPendingSwitchTo('mobile', e))
                        return false; //dhana
                    $('.vha-scj-tab-main').removeClass('scj-tab-active');
                    $(this).addClass('scj-tab-active');
                    $(".fx-blocks").addClass("displaynone");
                    $(".mb-blocks").removeClass("displaynone");
                });
                $("#vha-scj-stp3-fx-tab").on("click", function (e) {
                    if (blockIfPendingSwitchTo('fixed', e))
                        return false; //dhana
                    $('.vha-scj-tab-main').removeClass('scj-tab-active');
                    $(this).addClass('scj-tab-active');
                    $(".fx-blocks").removeClass("displaynone");
                    $(".mb-blocks").addClass("displaynone");
                    ActiveTab = "fixedModem";
                    /*let filterModemDev = ["Connect with device"]
                    let svcWF = SiebelApp.S_App.GetService("Workflow Process Manager");
                    let wfInputs = SiebelApp.S_App.NewPropertySet();
                    wfInputs.SetProperty("ProcessName", "VHA SSJ Fixed Plan Filter Process");
                    wfInputs.SetProperty("AccessTech", "Fibre To The Building");
                    wfInputs.SetProperty("NetworkIdent", "NBN");
                    wfInputs.SetProperty("MASSpeed", "54-70/20-10");
                    wfInputs.SetProperty("CustSeg", "");
                    let wfOutput = svcWF.InvokeMethod("RunProcess", wfInputs);
                    ModemData = wfOutput.childArray[0].childArray[0].childArray.filter(obj => filterModemDev.includes(obj.propArray.sType));
                    filteredmodems = ModemData;
                    $('.scj-filtermodem').prop('checked', true);*/
                    //filteredmodems = JSON.parse(JSON.stringify(MODEM_FIELDS));
                     $(`.availableplansheadingcontainer1[data-device="fixedplans"] .current-plan-warning-box`).addClass("displaynone"); //remove banner
                    if (coveragecheckstatus === "Done") { //fixed plans checks
                        if (PriorityNetwork != "" && Technologytype != "" && Maxattainablespeed != "") {
                            $('.availableplansheadingcontainer1[data-device="fixedplans"] > div').not('.vha-availableplansheadingcontainer').removeClass('displaynone');
                            const isChecked = document.getElementById('retrievenbnplanonlycheckbox').checked;
                            if (isChecked) {
                                CustomerSegment = "SMB";
                            } else {
                                CustomerSegment = "";
                            }
                            fixedPlansWF(PriorityNetwork, Technologytype, Maxattainablespeed, CustomerSegment); //func call for fixedplans WF
							fixedModemWF(PriorityNetwork, Technologytype, Maxattainablespeed, "");
                        } else {
                            $('.availableplansheadingcontainer1[data-device="fixedplans"] > div').not('.vha-availableplansheadingcontainer').addClass('displaynone');
                            document.querySelector('.availableplansheadingcontainer1[data-device="fixedplans"] .vha-availableplansheadingcontainer')
                            .insertAdjacentHTML('afterend', '<div class = "noPlans">No plans available.</div>');
                            document.querySelector('.vha-scj-st3-fx-devicestabs').style.minHeight = 'auto';
							//for modem
							$('#vha-scj-fx-modem-tab > div').not('.vha-ssj-tab-header-text').addClass('displaynone');
							document.querySelector('#vha-scj-fx-modem-tab .vha-ssj-tab-header-text')
							.insertAdjacentHTML('afterend', '<div class="noModem">No products available.</div>');
							document.querySelector('.vha-scj-st3-fx-devices').style.minHeight = 'auto'
                        }
                    } else {
                        $('.availableplansheadingcontainer1[data-device="fixedplans"] > div').not('.vha-availableplansheadingcontainer').addClass('displaynone');
                        document.querySelector('.availableplansheadingcontainer1[data-device="fixedplans"] .vha-availableplansheadingcontainer')
                        .insertAdjacentHTML('afterend', '<div class="noCoverage">Perform a coverage check to view available plans.</div>');
                        document.querySelector('.vha-scj-st3-fx-devicestabs').style.minHeight = 'auto';
						//for Modem
						$('#vha-scj-fx-modem-tab > div').not('.vha-ssj-tab-header-text').addClass('displaynone');
                        document.querySelector('#vha-scj-fx-modem-tab .vha-ssj-tab-header-text')
                        .insertAdjacentHTML('afterend', '<div class="noModemDev">Perform a coverage check to view available products.</div>');
                        document.querySelector('.vha-scj-st3-fx-devices').style.minHeight = 'auto';
                    }
                    /*updateCarousel(ActiveTab, FixedmodemIndex);
                    //let devicemodels = MODEM_FIELDS.map((dev) => (dev.ProductName));
                    let searchModemData = ModemData.map((dev) => dev.propArray["sSrcProdName"]);
                    $(".vha-scj-search-modem").autocomplete({
                        source: searchModemData.map(function (a) {
                            return {
                                label: a,
                                value: a,
                                type: "fixedModem"
                            };
                        }),
                        minLength: 0,
                        select: selectAutoCompleteVal
                    });*/
                });

                //tabs functionality  for device tabs

                $('#vha-scj-stp3-mobiles-tab').on('click', function (e) {
                    if (blockIfPendingSwitchTo('mobile', e))
                        return false; //dhana
                    $(`.current-plan-warning-box`).addClass("displaynone");
                    ActiveTab = "mobile";
                    $('.vha-scj-st3-mb-plans').removeClass('displaynone');
                    $('.vha-scj-tab-device').removeClass('scj-device-tab-active');
                    $(this).addClass('scj-device-tab-active');
                    $('.vha-scj-mobiletab').removeClass('displaynone');
                    $('.vha-scj-tablets-tab').addClass('displaynone');
                    $('.vha-scj-accessory-tab').addClass('displaynone');
                    $('.vha-scj-wearbles-tab').addClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="mobile"]').removeClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="tablet"]').addClass('displaynone');
                    const $container = $(`.availableplansheadingcontainer1[data-device="mobile"] .availableplans .plancontainer`);
                    const plansCount = $container.find(".availableplansdetailContainers").length;
                    if (currentRLI[0].DeviceItem && currentRLI[0].DeviceItem.length > 0 && currentRLI[0].PlanItem.Name) {
                        filterPlans = filterDevicePlans;
                        //displayPlans(filterPlans, "mobile");
                    } else {
                        filterPlans = jsonplans;
                        //displayPlans(filterPlans, "mobile");
                    }

                    if (plansCount === 0) {
                        displayPlans(jsonplans, "mobile");
                    }

                });
                $('#vha-scj-stp3-tablets-tab').on('click', function (e) {
                    if (blockIfPendingSwitchTo('tablet', e))
                        return false; //dhana
                    $(`.current-plan-warning-box`).addClass("displaynone");
                    ActiveTab = "tablet";
                    $('.vha-scj-st3-mb-plans').removeClass('displaynone');
                    $('.vha-scj-tab-device').removeClass('scj-device-tab-active');
                    $(this).addClass('scj-device-tab-active');
                    $('.vha-scj-mobiletab').addClass('displaynone');
                    $('.vha-scj-accessory-tab').addClass('displaynone');
                    $('.vha-scj-wearbles-tab').addClass('displaynone');
                    $('.vha-scj-tablets-tab').removeClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="tablet"]').removeClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="mobile"]').addClass('displaynone');
                    const $container = $(`.availableplansheadingcontainer1[data-device="tablet"] .availableplans .plancontainer`);
                    const plansCount = $container.find(".availableplansdetailContainers").length;
                    propositionInitialized = "N";
                    filterPlans = jsonTabletMbbPlans;
                    displayPlans(jsonTabletMbbPlans, "tablet");

                    if (plansCount === 0) {
                        propositionInitialized = "N";
                        displayPlans(jsonTabletMbbPlans, "tablet");
                    }
                    const $carousel = $(`.carosuel-main[data-id="tablet"] .vha-scj-carousel`);
                    const cardCount = $carousel.find(".vha-scj-card").length;

                    if (cardCount === 0) {
                        /* if(Tabletdata.length === 0){ // tablets Dev testing purpose
                        Tabletdata = DevicesGrouped;

                        } */
                        filteredTablets = Tabletdata; /*sowmya-6340*/
                        $('.scj-filtertablets').prop('checked', true);
                        //$('.scj-filtertablets[value="Apple"]').prop('checked', true);
                        //CreateDeviceTiles(filteredTablets,"tablet");
                        TabletcurrentIndex = 0;
                        updateCarousel('tablet', TabletcurrentIndex);
                        Tabletsearch();

                    }

                });
                $('#vha-scj-stp3-bundles-tab').on('click', function (e) {
                    //$(`.current-plan-warning-box`).addClass("displaynone");
                    $('.vha-scj-st3-mb-plans').addClass('displaynone');
                    $('.vha-scj-tab-device').removeClass('scj-device-tab-active');
                    $(this).addClass('scj-device-tab-active');
                    $('.vha-scj-mobiletab').addClass('displaynone');
                    $('.vha-scj-tablets-tab').addClass('displaynone');
                    $('.vha-scj-accessory-tab').addClass('displaynone');
                    $('.vha-scj-wearbles-tab').addClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="mobile"]').addClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="tablet"]').addClass('displaynone');
                });
                $('#vha-scj-stp3-Accessories-tab').on('click', function (e) {

                    CurrentTab = "Accessory";
                    $(`.current-plan-warning-box`).addClass("displaynone");
                    let res = cartValidations(); //plan and device alerts

                    if (res) {
                        return false;
                    }
                    ActiveTab = "accessory";
                    $('.vha-scj-st3-mb-plans').addClass('displaynone');
                    $('.vha-scj-tab-device').removeClass('scj-device-tab-active');
                    $('.vha-scj-accessory-tab').removeClass('displaynone');
                    $(this).addClass('scj-device-tab-active');
                    $('.vha-scj-mobiletab').addClass('displaynone');
                    $('.vha-scj-tablets-tab').addClass('displaynone');
                    $('.vha-scj-wearbles-tab').addClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="mobile"]').addClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="tablet"]').addClass('displaynone');
                    const $carousel = $(`.carosuel-main[data-id="accessory"] .vha-scj-carousel`);
                    const cardCount = $carousel.find(".vha-scj-card").length;

                    if (cardCount > 0) {
                        return false;

                    }

                    //call wf to get Accessories
                    var ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                    var Inputs = SiebelApp.S_App.NewPropertySet();
                    Inputs.SetProperty("ProcessName", "VHA DFA Product Info Process");
					Inputs.SetProperty("Type", "Accessory");
					Inputs.SetProperty("OrgName", SiebelApp.S_App.GetProfileAttr("VHANewOrg"));
                    var Output = ser.InvokeMethod("RunProcess", Inputs);
                    Accessoriesdata = Output.childArray[0].childArray[0].childArray[0].childArray;
                    filteredAccessories = Accessoriesdata; /*sowmya-6340*/
                    $('.scj-filteraccessories').prop('checked', true);
                    //$('.scj-filteraccessories[value="Apple"]').prop('checked', true);
                    //CreateAccessoryTiles(filteredAccessories);
                    AccessorycurrentIndex = 0;
                    updateCarousel(ActiveTab, AccessorycurrentIndex);
                    //CreateAccessoryTiles(Accessoriesdata);
                    let Accesdata = Accessoriesdata.map(obj => obj.propArray["Device Name"]);
                    $(".vha-scj-search-accessory").autocomplete({
                        source: Accesdata.map(function (a) {
                            return {
                                label: a,
                                value: a,
                                type: "Accessory"
                            };
                        }),
                        minLength: 0,
                        select: selectAutoCompleteVal
                    });

                });

                $('#vha-scj-stp3-Wearables-tab').on('click', function (e) {

                    CurrentTab = "wearable";
                    $(`.current-plan-warning-box`).addClass("displaynone");
                    let res = cartValidations(); //plan and device alerts
                    if (res) {
                        return false;
                    }
                    ActiveTab = "Wearble"; // accessory, Wearble, tablet
                    $('.vha-scj-st3-mb-plans').addClass('displaynone');
                    $('.vha-scj-tab-device').removeClass('scj-device-tab-active');
                    $('.vha-scj-wearbles-tab').removeClass('displaynone');
                    $(this).addClass('scj-device-tab-active');
                    $('.vha-scj-mobiletab').addClass('displaynone');
                    $('.vha-scj-tablets-tab').addClass('displaynone');
                    $('.vha-scj-accessory-tab').addClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="mobile"]').addClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="tablet"]').addClass('displaynone');
                    const $carousel = $(`.carosuel-main[data-id="Wearble"] .vha-scj-carousel`);
                    const cardCount = $carousel.find(".vha-scj-card").length;

                    if (cardCount === 0) {
                        groupWearables();
                        filteredWearables = Wearablesdata;
                        $('.scj-filterwearbles').prop('checked', true);
                        //$('.scj-filterwearbles[value="Apple"]').prop('checked', true);
                        //CreateWearbleTiles(filteredWearables,"Wearble");
                        WearblecurrentIndex = 0;
                        updateCarousel(ActiveTab, WearblecurrentIndex);

                    }
                });
                $('#vha-scj-stp3-tradein-tab').on('click', function (e) {
                    $('.vha-scj-tab-device').removeClass('scj-device-tab-active');
                    $(this).addClass('scj-device-tab-active');
                    $('.vha-scj-mobiletab').addClass('displaynone');
                    $('.vha-scj-tablets-tab').addClass('displaynone');
                    $('.vha-scj-accessory-tab').addClass('displaynone');
                    $('.vha-scj-wearbles-tab').addClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="mobile"]').addClass('displaynone');
                    $('.availableplansheadingcontainer1[data-device="tablet"]').addClass('displaynone');
                });

                //filter devices
                /*  $('.scj-filtermobiles').on('change', function (e) {
                if ($(this).is(':checked')) {
                // filter all devices here
                console.log($(this).val());
                FilteredDevices = filterByBrand($(this).val());
                //CreateDeviceTiles(FilteredDevices,"mobile");


                }
                }); */

                $('.scj-filtermobiles').on('change', function () {
                    // Get all selected brands
                    const selectedBrands = $('.scj-filtermobiles:checked').map(function () {
                        return $(this).val();
                    }).get();

                    if (selectedBrands.length === 0) {
                        // Default to Apple if no brand is selected
                        filteredDevices = DevicesGrouped; /*sowmya-6340*/
                    } else {
                        filteredDevices = filterByBrands(selectedBrands);
                    }

                    if ($('#vha-scj-sort-devices').val() != "popular") {
                        let selectedValue = $('#vha-scj-sort-devices').val();
                        SortDevices(selectedValue);
                    } else {
                        // Update the carousel
                        //CreateDeviceTiles(filteredDevices, "mobile");
                        MobilecurrentIndex = 0;
                        updateCarousel('mobile', MobilecurrentIndex);
                    }

                });

                //filter tablets
                $('.scj-filtertablets').on('change', function (e) {
                    const selectedBrands = $('.scj-filtertablets:checked').map(function () {
                        return $(this).val();
                    }).get();

                    if (selectedBrands.length === 0) {
                        // Default to Apple if no brand is selected
                        filteredTablets = Tabletdata; /*sowmya-6340*/
                    } else {
                        filteredTablets = filterByBrands(selectedBrands);
                    }

                    if ($('#vha-scj-sort-tablets').val() != "popular") {
                        let selectedValue = $('#vha-scj-sort-tablets').val();
                        SortDevices(selectedValue);
                    } else {
                        // Update the carousel
                        //CreateDeviceTiles(filteredTablets, "tablet");
                        TabletcurrentIndex = 0;
                        updateCarousel('tablet', TabletcurrentIndex);
                    }

                });
                //filter wearbles
                $('.scj-filterwearbles').on('change', function (e) {
                    const selectedBrands = $('.scj-filterwearbles:checked').map(function () {
                        return $(this).val();
                    }).get();

                    if (selectedBrands.length === 0) {
                        // Default to Apple if no brand is selected
                        filteredWearables = Wearablesdata;
                    } else {
                        filteredWearables = filterByBrands(selectedBrands);
                    }
                    if ($('#vha-scj-sort-wearbles').val() != "popular") {
                        let selectedValue = $('#vha-scj-sort-wearbles').val();
                        SortDevices(selectedValue);
                    } else {
                        // Update the carousel
                        //CreateWearbleTiles(filteredWearables, "Wearble");
                        WearblecurrentIndex = 0;
                        updateCarousel('Wearble', WearblecurrentIndex);
                    }

                });
                //filter accessories
                $('.scj-filteraccessories').on('change', function () {
                    // Get all selected brands
                    const selectedBrands = $('.scj-filteraccessories:checked').map(function () {
                        return $(this).val();
                    }).get();

                    if (selectedBrands.length === 0) {
                        // Default to Apple if no brand is selected
                        filteredAccessories = Accessoriesdata; /*sowmya-6340*/
                    } else {
                        filteredAccessories = filterByBrands(selectedBrands);
                    }

                    if ($('#vha-scj-sort-accessories').val() != "popular") {
                        let selectedValue = $('#vha-scj-sort-accessories').val();
                        SortDevices(selectedValue);
                    } else {
                        // Update the carousel
                        //CreateAccessoryTiles(filteredAccessories);
                        AccessorycurrentIndex = 0;
                        updateCarousel('accessory', AccessorycurrentIndex);
                    }

                });
                //filter fixed modem
                $('.scj-filtermodem').on('change', function () {
                    // Get all selected brands
                    const selectedBrands = $('.scj-filtermodem:checked').map(function () {
                        return $(this).val();
                    }).get();

                    if (selectedBrands.length === 0) {
                        filteredmodems = ModemData;
                    } else {
                        filteredmodems = filterByBrands(selectedBrands);
                    }

                    if ($('#vha-scj-sort-modem-fx').val() != "popular") {
                        let selectedValue = $('#vha-scj-sort-modem-fx').val();
                        SortDevices(selectedValue);
                    } else {
                        // Update the carousel
                        //CreateAccessoryTiles(filteredAccessories);
                        FixedmodemIndex = 0;
                        updateCarousel('fixedModem', FixedmodemIndex);
                    }

                });

						// Handle Add to Cart
						$('.vha-scj-carousel').on('click', '.vha-scj-select-btn', function () {
							const $card = $(this).closest('.vha-scj-card');
							const dataId = $card.closest('.carosuel-main').data('id');
							const productId = $card.attr('data-product-id'); //productid
							const PLUS_ICON_HTML = `
								<span class="vha-selectbtn-accessory">
								<img src="images/custom/Plus.svg" id="accessory-select-plus-icon">
								</span>`;  /*sowmya*/
							//const monthlyPrice = $card.find(".device-monthly-price").text();
							//const productId = $(this).data('product-id');
							//default show edd
							// $(`.carosuel-main[data-id="${dataId}"] .vha-delivery-div`).addClass('displaynone');
							// $card.find(".vha-delivery-div").removeClass('displaynone');
							//unselect - CM-6297
							const isSelected = $card.hasClass('selected-card'); // check if already selected		
							if (isSelected) {
								if (dataId === 'mobile') {
									currentRLI[0].DeviceItem = []; // clear mobile device
								} else if (dataId === 'tablet') {
									currentRLI[0].TabletItem = []; // clear tablet device
								}
								else if (dataId === 'accessory') {
									// Remove from AccItem array using productId
									currentRLI[0].AccItem = currentRLI[0].AccItem.filter(item => item.Accessory__Code !== productId);
								}
								else if (dataId === 'Wearble') {
									// Remove from SecondaryItem array using productId
									currentRLI[0].SecondaryItem = currentRLI[0].SecondaryItem.filter(item => item.Wearble__Code !== productId);
								}
								else if (dataId === 'fixedModem') {
									// Remove UI selection
									$(this).removeClass('selected-card-btn');
									$card.removeClass('selected-card');
									// Remove from FixedModem array 
									currentRLI[0].FixedmodemItem = currentRLI[0].FixedmodemItem.filter(item => item.FixedModem__Code !== productId);
								}


								// Reset UI
								const PLUS_ICON_HTML = `
								<span class="vha-selectbtn-accessory">
								<img src="images/custom/Plus.svg" id="accessory-select-plus-icon">
								</span>`;  /*sowmya*/
								$card.removeClass('selected-card');
								$(this)
									.html('Select ' + PLUS_ICON_HTML)
									.removeClass('selected-card-btn')
									.attr('aria-pressed', 'false');
								$card.find('.vha-scj-quantity').addClass('displaynone');
								console.log(`Unselected ${dataId} device`);
								return;
							}

                    switch (dataId) {
                    case "mobile": {
                            //    if(currentRLI.length > 1){
                            // 	   // alert("You have seletcted mutiple plans, device selection is allowed only with one plan.")
                            // 	   $(`.vha-scj-mobiletab .current-plan-warning-box`).removeClass("displaynone");
                            // 	   $(`.vha-scj-mobiletab .current-plan-warning-box .warning-text`).text("You have selected mutiple plans, device selection is allowed only with one plan.");
                            //        return false;
                            //    }
                            //console.log(`Add to cart from carousel: ${dataId}, product ID: ${productId}`);
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                            $(this).text("Selected");
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                            $card.addClass('selected-card');
                            $(this).addClass("selected-card-btn");

                            //get selected variant details
                            const modelName = $card.find(".vha-scj-model").text().trim();
                            const selectedColor = $card.find(".vha-scj-colour-select").val();
                            const selectedStorage = $card.find(".vha-scj-storage-select").val();
                            const paymentTerm = $card.find(".vha-scj-payment-tr-select").val();
                            const deviceCare = $card.find(".vha-scj-device-care-field select option:selected").text().trim();
                            const monthlyPrice = $card.find(".device-monthly-price").text();
                            currentRLI.AllCostPerMonth = $card.find(".device-monthly-price").text();
                            currentRLI.TotalSrvPerMth = $card.find(".device-monthly-price").text();

                            const matchedDevice = DevicesGrouped.find((device) => device.name === modelName);

                            if (matchedDevice) {
                                const matchedVariant = matchedDevice.variants.find((variant) => variant.Color === selectedColor && variant.Capacity === selectedStorage);
                                //dhana
                                $('.vha-scj-mobiletab .current-plan-warning-box').addClass("displaynone");

                                if (matchedVariant) {
                                    //dhana
                                    $('.vha-scj-mobiletab .current-plan-warning-box').addClass("displaynone");
                                    let insurName = "";
                                    let insurPrice = "";
                                    let insurId = "";

                                    if (deviceCare != 'None') {
                                        insurPrice = $card.find(".vha-scj-device-care-field select option:selected").attr('data-price') || "0.00";
                                        insurId = $card.find(".vha-scj-device-care-field select option:selected").val();
                                        insurName = deviceCare;
                                    }

                                    /*currentRLI.DeviceItem[0].UI__Capacity = matchedVariant.Capacity;
                                    currentRLI.DeviceItem[0].UI__Color = matchedVariant.Color;
                                    currentRLI.DeviceItem[0].UI__RRP__Inc__GST = matchedVariant.RRP_Inc_Gst;
                                    currentRLI.DeviceItem[0].UI__Source_Product_Name = matchedVariant.Source_Product_Name;
                                    currentRLI.DeviceItem[0].Name = matchedVariant.Make;
                                    currentRLI.DeviceItem[0].Item__Code = matchedVariant.Product_Code;
                                    currentRLI.DeviceItem[0].Term = paymentTerm; */

                                    let matchedDeviceObj = {
                                        UI__Capacity: matchedVariant.Capacity,
                                        UI__Color: matchedVariant.Color,
                                        UI__RRP__Inc__GST: matchedVariant.RRP_Inc_Gst,
                                        UI__Source_Product_Name: matchedVariant.Source_Product_Name,
                                        Name: matchedVariant.Make,
                                        DeviceTerm: paymentTerm,
                                        "Contract__Amount": matchedVariant.RRP_Inc_Gst,
                                        "Monthly__Repayment": monthlyPrice,
                                        Action: "Add",
                                        Type: "Device",
                                        Category: "Device",
                                        PropSAMId: matchedVariant.Proposition_Sam_Id,

                                        Item__Name: matchedVariant.Source_Product_Name,
                                        Item__Code: matchedVariant.Product_Code,
                                        ProdIntegrationId: "",
                                        Additional__Info: "",
                                        IMEI___Serial__Number: "",
                                        "Original__Order__Number": "",
                                        "Original__Purchase__Date": "",
                                        "Prepayment__Amount": "0.00",
                                        "Term": paymentTerm,
                                        "Term__Override": "",
                                        "Insurance": insurName,
                                        "InsPri": insurPrice,
                                        "insurId": insurId
                                    };
                                    if (currentRLI[0].mobilePlanfirst === 'Y') {
                                        currentRLI[0].mobilefirst = 'N';
                                    }
                                    if (currentRLI[0].mobilePlanfirst === 'N') {
                                        currentRLI[0].mobilefirst = 'Y';
                                        //    displayPlansProductCode(matchedVariant.Product_Code, dataId); //dhana commented
                                    }
                                    currentRLI[0].DeviceItem = [];
                                    currentRLI[0].DeviceItem.push(matchedDeviceObj);
                                    //use productCode for cart logic
                                } else {
                                    // alert("No variant matched for selected color and storage, try other variants");
                                    $(`.vha-scj-mobiletab .current-plan-warning-box`).removeClass("displaynone");
                                    $(`.vha-scj-mobiletab .current-plan-warning-box .warning-text`).text("No variant matched try other variants.");
                                    $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                                    $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                                    $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                                }
                            } else {
                                console.log("No matching device found for model:", modelName);
                            }

                            break;
                        }
                    case "tablet": {

                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                            $(this).text("Selected");
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                            $card.addClass('selected-card');
                            $(this).addClass("selected-card-btn");
                            //get selected variant details
                            const modelName = $card.find(".vha-scj-model").text().trim();
                            const selectedColor = $card.find(".vha-scj-colour-select").val();
                            const selectedStorage = $card.find(".vha-scj-storage-select").val();
                            const paymentTerm = $card.find(".vha-scj-payment-tr-select").val();
                            const deviceCare = $card.find(".vha-scj-device-care-field select option:selected").text().trim();
                            const monthlyPrice = $card.find(".device-monthly-price").text();

                            const matchedDevice = Tabletdata.find((device) => device.name === modelName);
                            if (matchedDevice) {
                                const matchedVariant = matchedDevice.variants.find((variant) => variant.Color === selectedColor && variant.Capacity === selectedStorage);
                                //dhana
                                $('.vha-scj-tablets-tab .current-plan-warning-box').addClass("displaynone");

                                if (matchedVariant) {
                                    //dhana
                                    $('.vha-scj-tablets-tab .current-plan-warning-box').addClass("displaynone");
                                    let insurName = "";
                                    let insurPrice = "";
                                    let insurId = "";

                                    if (deviceCare != 'None') {
                                        insurPrice = $card.find(".vha-scj-device-care-field select option:selected").attr('data-price') || "0.00";
                                        insurId = $card.find(".vha-scj-device-care-field select option:selected").val();
                                        insurName = deviceCare;
                                    }
                                    let matchedDeviceObj = {
                                        UI__Capacity: matchedVariant.Capacity,
                                        UI__Color: matchedVariant.Color,
                                        UI__RRP__Inc__GST: matchedVariant.RRP_Inc_Gst,
                                        UI__Source_Product_Name: matchedVariant.Source_Product_Name,
                                        Name: matchedVariant.Make,
                                        Item__Code: matchedVariant.Product_Code,
                                        DeviceTerm: paymentTerm,
                                        "Contract__Amount": matchedVariant.RRP_Inc_Gst,
                                        "Monthly__Repayment": monthlyPrice,
                                        Action: "Add",
                                        Type: "Tablet",
                                        Category: "Tablet",
                                        PropSAMId: matchedVariant.Proposition_Sam_Id,
                                        "Insurance": insurName,
                                        "InsPri": insurPrice,
                                        insurId: insurId
                                    };
                                    //if (Object.keys(currentRLI[0].PlanItem).length === 0) displayPlansProductCode(matchedVariant.Product_Code);
                                    //Marvin: Added for CM-6197
                                    if (currentRLI[0].mobilePlanfirst === 'Y') {
                                        currentRLI[0].mobilefirst = 'N';
                                    }
                                    if (currentRLI[0].mobilePlanfirst === 'N') {
                                        currentRLI[0].mobilefirst = 'Y';
                                        //    displayPlansProductCode(matchedVariant.Product_Code, dataId); //dhana commented
                                    }
                                    currentRLI[0].TabletItem = [];
                                    currentRLI[0].TabletItem.push(matchedDeviceObj);
                                    //displayPlansProductCode(matchedVariant.Product_Code, dataId); //dhana commented
                                    //use productCode for cart logic
                                } else {
                                    // alert("No variant matched for selected color and storage, try other variants");
                                    $(`.vha-scj-tablets-tab .current-plan-warning-box`).removeClass("displaynone");
                                    $(`.vha-scj-tablets-tab .current-plan-warning-box .warning-text`).text("No variant matched try other variants.");
                                    $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                                    $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass("selected-card-btn");
                                    $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass("selected-card");
                                }
                            } else {
                                console.log("No matching device found for model:", modelName);
                            }

                            break;
                        }
                    case "accessory": {

                            // add to currentri
                            const productcode = $card.find(".vha-scj-product-code").text().trim();
                            const matchedDevice = Accessoriesdata.find((device) => device.propArray["Product Code"] === productcode);
                            const props = matchedDevice.propArray;
                            const monthlyPrice = $card.find(".device-monthly-price").text();
                            if (matchedDevice) {
                                let matchedDeviceObj = {
                                    Action: "Add",
                                    Type: "Accessory",
                                    ProdIntegrationId: "",
                                    Accessory__Code: props['Product Code'],
                                    Accessory__Name: props['Device Name'],
                                    Accessory__RRP__Exc__GST: props['RRP Exc GST'],
                                    Accessory__RRP__Inc__GST: props['RRP'],
                                    Category: props['Category'],
                                    Prepayment__Amount: ""
                                };
                                if (currentRLI[0].AccItem.length < 10) {
                                    $card.find(".vha-scj-quantity").removeClass('displaynone');
                                    $(this).text("Selected");
                                    $card.addClass('selected-card');
                                    $(this).addClass("selected-card-btn");
                                    currentRLI[0].AccItem.push(matchedDeviceObj);
                                    $('.vha-ssj-items-num').text(currentRLI[0].AccItem.length);
                                } else {
                                    $(this).text("Select");
                                    $card.removeClass('selected-card');
                                    $(this).removeClass("selected-card-btn");
                                    $card.find(".vha-scj-quantity").addClass('displaynone');
                                    //alert("Please select less accessories");
                                    $(`.vha-scj-accessory-tab .current-plan-warning-box`).removeClass("displaynone");
                                    $(`.vha-scj-accessory-tab .current-plan-warning-box .warning-text`).text("Please select less Accessories and refer the customer to a store to purchase any additional accessories outright.");
                                }
                            }
                            break;
                        }
                    case "fixedModem": {
                            // add to currentri
                            const productcode = $card.data('product-id');
                            //const matchedDevice = MODEM_FIELDS.find((device) => device.productCode == productcode);
                            const matchedDevice = ModemData.find((device) => device.propArray["sProdCode"] == productcode);
                            //const props = matchedDevice.propArray;
                            const monthlyPrice = $card.find(".device-total-cost").text();
                            if (matchedDevice) {
                                let matchedDeviceObj = {
                                    Action: "Add",
                                    Type: "FixedModem",
                                    ProdIntegrationId: "",
                                    FixedModem__Code: matchedDevice.propArray["sProdCode"],
                                    FixedModem__Name: matchedDevice.propArray["sSrcProdName"],
                                    RRP__Exc__GST: "",
                                    RRP__Inc__GST: matchedDevice.propArray["sRRPInGST"],
                                    Category: "modem",
                                    Prepayment__Amount: ""
                                };

                                $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                                $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                                $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                                $(this).text("Selected");
                                $card.addClass('selected-card');
                                $(this).addClass("selected-card-btn");
                                currentRLI[0].FixedmodemItem = [];
                                currentRLI[0].FixedmodemItem.push(matchedDeviceObj);
                            }
                            break;
                        }
                    case "Wearble": {
                            const modelName = $card.find(".vha-scj-model").text().trim();
                            const selectedColor = $card.find(".vha-scj-colour-select").val();
                            const bandsize = $card.find(".vha-scj-band-size-select").val();
                            const band = $card.find(".vha-scj-band-select").val();
                            const casesize = $card.find(".vha-scj-case-size-select").val();
                            const paymentTerm = $card.find(".vha-scj-payment-tr-select").val();
                            const deviceCare = $card.find(".vha-scj-device-care-field select option:selected").text().trim();
                            const monthlyPrice = $card.find(".device-monthly-price").text();
                            //Marvin: Added Prepayment__Amount for CM-5195
                            const matchedDevice = Wearablesdata.find((device) => device.name === modelName);
                            if (matchedDevice) {
                                const matchedVariant = matchedDevice.variants.find((variant) => variant['VHA SMS Colour'] === selectedColor && variant['VHA Band'] === band && variant['VHA Band Size'] === bandsize && variant['VHA Case Size'] === casesize);

                                if (matchedVariant) {

                                    if ($('.vha-scj-wearbles-tab .current-plan-warning-box .warning-text').text().trim() === "No variant matched try other variants.") {
                                        $('.vha-scj-wearbles-tab .current-plan-warning-box').addClass("displaynone");
                                    }

                                    let insurName = "";
                                    let insurPrice = "";
                                    let insurId = "";

                                    if (deviceCare != 'None') {
                                        insurPrice = $card.find(".vha-scj-device-care-field select option:selected").attr('data-price') || "0.00";
                                        insurId = $card.find(".vha-scj-device-care-field select option:selected").val();
                                        insurName = deviceCare;
                                    }

                                    let matchedDeviceObj = {
                                        Type: "SecondaryDevice",
                                        Action: "Add",
                                        Item__Name: matchedVariant['VHA Product Name'],
                                        ProdIntegrationId: "",
                                        Wearble__Code: matchedVariant['Product Code'],
                                        Term: paymentTerm,
                                        RRP__Inc__GST: matchedVariant['VHA RRP Inc GST'],
                                        BandSize: matchedVariant['VHA Band Size'],
                                        Band: matchedVariant['VHA Band'],
                                        CaseSize: matchedVariant['VHA Case Size'],
                                        Color: matchedVariant['VHA SMS Colour'],
                                        Additional__Info: "",
                                        Category: matchedVariant['VHA Category'],
                                        Insurance: insurName,
                                        InsPri: insurPrice,
                                        insurId: insurId,
                                        Monthly__Repayment: monthlyPrice
                                    };
                                    if (currentRLI[0].SecondaryItem.length < 5) {
                                        $card.find(".vha-scj-quantity").removeClass('displaynone');
                                        $(this).text("Selected");
                                        $card.addClass('selected-card');
                                        $(this).addClass("selected-card-btn");
                                        currentRLI[0].SecondaryItem.push(matchedDeviceObj);
                                    } else {
                                        $(this).text("Select");
                                        $card.removeClass('selected-card');
                                        $(this).removeClass("selected-card-btn");
                                        $card.find(".vha-scj-quantity").addClass('displaynone');
                                        // alert('Already Added maximun Quantity 5 - wearbles ');
                                        $(`.vha-scj-wearbles-tab .current-plan-warning-box`).removeClass("displaynone");
                                        $(`.vha-scj-wearbles-tab .current-plan-warning-box .warning-text`).text("Maximum of 5 wearables only allowed. Please select less wearables.");

                                    }

                                    //use productCode for cart logic
                                } else {
                                    // alert("No variant matched for selected color and storage, try other variants");
                                    $(`.vha-scj-wearbles-tab .current-plan-warning-box`).removeClass("displaynone");
                                    $(`.vha-scj-wearbles-tab .current-plan-warning-box .warning-text`).text("No variant matched try other variants.");
                                    $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                                    $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                                    $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                                }
                            } else {
                                //console("No matching device found for model:", modelName);
                            }
                            break;
                        }
                    default:
                        break;
                    }

                });

                // Handle Color Selection
                $('.vha-scj-carousel').on('change', '.vha-scj-colour-select', function () {
                    const $card = $(this).closest('.vha-scj-card');
                    const dataId = $card.closest('.carosuel-main').data('id');
                    const color = $(this).val();
                    const deviceName = $card.find('.vha-scj-model').text();

                    //Marvin: Added for CM-5155 to show the correct device image.
                    let deviceImage = VHAAppUtilities.GetDevicePix(deviceName, color, "Device");
                    $card.children()[0].src = deviceImage;

                    // Optional: mark selected
                    $(this).addClass('selected').siblings().removeClass('selected');

                    switch (dataId) {
                    case "mobile": {
                            //  console.log(`Color selected in carousel ${dataId}: ${color}`);
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                            updatePricing($card);
                            let visibleMobileCodes = getVisibleProductCodes();
                            let prodid = $card.closest('.vha-scj-card').attr('data-product-id');
                            let newcodes = visibleMobileCodes.filter(obj => (obj.productId === prodid));
                            callStockCheckWorkflow(newcodes);

                            break;
                        }
                    case "tablet": {
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                            updatePricing($card);
                            let visibleMobileCodes = getVisibleProductCodes();
                            let prodid = $card.closest('.vha-scj-card').attr('data-product-id');
                            let newcodes = visibleMobileCodes.filter(obj => (obj.productId === prodid));
                            callStockCheckWorkflow(newcodes);

                            break;
                        }
                    case "Wearble": {
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                            updatePricing($card);
                            let visibleMobileCodes = getVisibleProductCodes();
                            let prodid = $card.closest('.vha-scj-card').attr('data-product-id');
                            let newcodes = visibleMobileCodes.filter(obj => obj === prodid);
                            callStockCheckWorkflow(newcodes);

                            break;
                        }
                    default:
                        break;
                    }

                });

                // Handle Storage Selection
                $('.vha-scj-carousel').on('change', '.vha-scj-storage-select', function () {
                    const $card = $(this).closest('.vha-scj-card');
                    const dataId = $card.closest('.carosuel-main').data('id');
                    const storage = $(this).val();

                    $(this).addClass('selected').siblings().removeClass('selected');

                    switch (dataId) {
                    case "mobile": {
                            //console.log(`Storage selected in carousel ${dataId}: ${storage}`);
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                            updatePricing($card);
                            let visibleMobileCodes = getVisibleProductCodes();
                            let prodid = $card.closest('.vha-scj-card').attr('data-product-id');
                            let newcodes = visibleMobileCodes.filter(obj => (obj.productId === prodid));

                            callStockCheckWorkflow(newcodes);
                            break;
                        }
                    case "tablet": {
                            //console.log(`Storage selected in carousel ${dataId}: ${storage}`);
                            //console.log(`Storage selected in carousel ${dataId}: ${storage}`);
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                            $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                            updatePricing($card);
                            let visibleMobileCodes = getVisibleProductCodes();
                            let prodid = $card.closest('.vha-scj-card').attr('data-product-id');
                            let newcodes = visibleMobileCodes.filter(obj => (obj.productId === prodid));
                            callStockCheckWorkflow(newcodes);
                            break;
                        }
                    case "laptop":
                        break;

                    default:
                        break;
                    }

                });

                // Handle Payment Term Change
                $('.vha-scj-carousel').on('change', '.vha-scj-payment-tr-select', function () {
                    const $card = $(this).closest('.vha-scj-card');
                    const dataId = $card.closest('.carosuel-main').data('id');
                    const term = $(this).val();

                    switch (dataId) {
                    case "mobile":
                        //console.log(`Payment term changed in carousel ${dataId}: ${term}`);
                        updatePricing($card);
                        break;

                    case "tablet":
                        updatePricing($card);
                        break;

                    case "Wearble":
                        updatePricing($card);
                        break;

                    default:
                        break;
                    }

                });
                $('.vha-scj-carousel').on('change', '.vha-scj-case-size-select', function () {
                    const $card = $(this).closest('.vha-scj-card');
                    const dataId = $card.closest('.carosuel-main').data('id');
                    switch (dataId) {
                    case "Wearble":
                        $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                        $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                        $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                        updatePricing($card);
                        let visibleMobileCodes = getVisibleProductCodes();
                        let prodid = $card.closest('.vha-scj-card').attr('data-product-id');
                        let newcodes = visibleMobileCodes.filter(obj => obj === prodid);
                        callStockCheckWorkflow(newcodes);

                        break;

                    default:
                        break;
                    }

                });
                $('.vha-scj-carousel').on('change', '.vha-scj-band-select', function () {
                    const $card = $(this).closest('.vha-scj-card');
                    const dataId = $card.closest('.carosuel-main').data('id');
                    switch (dataId) {
                    case "Wearble":
                        $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                        $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                        $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                        updatePricing($card);
                        let visibleMobileCodes = getVisibleProductCodes();
                        let prodid = $card.closest('.vha-scj-card').attr('data-product-id');
                        let newcodes = visibleMobileCodes.filter(obj => obj === prodid);
                        callStockCheckWorkflow(newcodes);

                        break;

                    default:
                        break;
                    }

                });
                $('.vha-scj-carousel').on('change', '.vha-scj-band-size-select', function () {
                    const $card = $(this).closest('.vha-scj-card');
                    const dataId = $card.closest('.carosuel-main').data('id');
                    switch (dataId) {
                    case "Wearble":
                        $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).text('Select');
                        $(`.carosuel-main[data-id="${dataId}"] .vha-scj-select-btn`).removeClass('selected-card-btn');
                        $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).removeClass('selected-card');
                        updatePricing($card);
                        let visibleMobileCodes = getVisibleProductCodes();
                        let prodid = $card.closest('.vha-scj-card').attr('data-product-id');
                        let newcodes = visibleMobileCodes.filter(obj => obj === prodid);
                        callStockCheckWorkflow(newcodes);

                        break;

                    default:
                        break;
                    }

                });

                // Handle Carousel Navigation
                $('.carosuel-main').on('click', '.vha-scj-prev-btn', function () {
                    const $carousel = $(this).closest('.carosuel-main');
                    const dataId = $carousel.data('id');
                    switch (dataId) {
                    case "mobile": {
                            const perPage = getCardsPerPage();
                            MobilecurrentIndex = Math.max(0, MobilecurrentIndex - perPage);
                            updateCarousel('mobile', MobilecurrentIndex);
                            break;
                        }
                    case "tablet": {
                            const perPage = getCardsPerPage();
                            TabletcurrentIndex = Math.max(0, TabletcurrentIndex - perPage);
                            updateCarousel('tablet', TabletcurrentIndex);
                            break;
                        }

                    case "accessory": {
                            const perPage = getCardsPerPage();
                            AccessorycurrentIndex = Math.max(0, AccessorycurrentIndex - perPage);
                            updateCarousel('accessory', AccessorycurrentIndex);
                            break;
                        }
                    case "fixedModem": {
                            const perPage = getCardsPerPage();
                            FixedmodemIndex = Math.max(0, FixedmodemIndex - perPage);
                            updateCarousel('fixedModem', FixedmodemIndex);
                            break;
                        }
                    case "Wearble": {
                            const perPage = getCardsPerPage();
                            WearblecurrentIndex = Math.max(0, WearblecurrentIndex - perPage);
                            updateCarousel('Wearble', WearblecurrentIndex);
                            break;
                        }

                    default:
                        break;
                    }

                });

                $('.carosuel-main').on('click', '.vha-scj-next-btn', function () {
                    const $carousel = $(this).closest('.carosuel-main');
                    const dataId = $carousel.data('id');
                    switch (dataId) {
                    case "mobile": {
                            const perPage = getCardsPerPage();
                            //const total = $(".vha-scj-card").length;
                            //const total = $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).length;
                            const total = filteredDevices.length;
                            MobilecurrentIndex = Math.min(MobilecurrentIndex + perPage, total - perPage);
                            updateCarousel('mobile', MobilecurrentIndex);
                            //stock status
                            let visibleMobileCodes = getVisibleProductCodes();
                            callStockCheckWorkflow(visibleMobileCodes);
                            break;
                        }
                    case "tablet": {
                            const perPage = getCardsPerPage();
                            // const total = $(".vha-scj-card").length;
                            //const total = $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).length;
                            const total = filteredTablets.length;
                            TabletcurrentIndex = Math.min(TabletcurrentIndex + perPage, total - perPage);
                            updateCarousel('tablet', TabletcurrentIndex);
                            //stock status
                            let visibleMobileCodes = getVisibleProductCodes();
                            callStockCheckWorkflow(visibleMobileCodes);
                            break;
                        }
                    case "accessory": {
                            const perPage = getCardsPerPage();
                            //const total = $(".vha-scj-card").length;
                            //const total = $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).length;
                            const total = filteredAccessories.length;
                            AccessorycurrentIndex = Math.min(AccessorycurrentIndex + perPage, total - perPage);
                            updateCarousel(dataId, AccessorycurrentIndex);
                            //stock status
                            let visibleMobileCodes = getVisibleProductCodes();
                            callStockCheckWorkflow(visibleMobileCodes);
                            break;
                        }
                    case "fixedModem": {
                            const perPage = getCardsPerPage();
                            //const total = $(".vha-scj-card").length;
                            //const total = $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).length;
                            //const total = MODEM_FIELDS.length;
                            const total = ModemData.length;
                            FixedmodemIndex = Math.min(FixedmodemIndex + perPage, total - perPage);
                            updateCarousel(dataId, FixedmodemIndex);
                            //stock status
                            //let visibleMobileCodes = getVisibleProductCodes();
                            //callStockCheckWorkflow(visibleMobileCodes);
                            break;
                        }
                    case "Wearble": {
                            const perPage = getCardsPerPage();
                            //const total = $(".vha-scj-card").length;
                            //const total = $(`.carosuel-main[data-id="${dataId}"] .vha-scj-card`).length;
                            const total = filteredWearables.length;
                            WearblecurrentIndex = Math.min(WearblecurrentIndex + perPage, total - perPage);
                            updateCarousel(dataId, WearblecurrentIndex);
                            //stock status
                            let visibleMobileCodes = getVisibleProductCodes();
                            callStockCheckWorkflow(visibleMobileCodes);
                            break;
                        }

                    default:
                        break;
                    }

                });

                //Step1 Next Button Enable - Start*/
                /*const input = document.getElementById('vha-scj-step1-firstNameInput');
                const button = document.getElementById('vha-scj-step1-nextButton');
                input.addEventListener('input', () => {
                button.disabled = input.value.trim() === '';
                });*/

                const inputName = $('input[aria-label="First Name"]');
                const buttonLogin = $('button[title="Enter New Customer Details Form Applet:Next"]');
                inputName.on('input', function () {
                    const inputValue = $(this).val().trim();
                    buttonLogin.prop('disabled', inputValue === '');
                    buttonLogin.addClass('nextbtnActive');
                });

                //Step1 Next Button Enable - End*/

                //Step3 Coverage Check Toggle Start*/
                const chevronimg = document.getElementById('chevronimg');
                const mobilecoveragecheckresultdetails = document.getElementById('mobilecoveragecheckstep3result');
                chevronimg.addEventListener('click', () => {
                    const isHidden = window.getComputedStyle(mobilecoveragecheckresultdetails).display === 'none';

                    // Rotate icon based on state dhana - CM-6435
                    const imgElement = document.getElementsByClassName('chevronimg')[0].querySelector('img');
                    if (imgElement) {
                        imgElement.style.transition = 'transform 0.3s ease'; 
                        imgElement.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
                    }

                    mobilecoveragecheckresultdetails.style.display = isHidden ? 'block' : 'none';
                });

                const fixedchevronimg = document.getElementById('fixedchevronimg');
                const fixedcoveragecheckstep3result = document.getElementById('fixedcoveragecheckstep3result');

                /*fixedchevronimg.addEventListener('click', () => {
                const isHidden = window.getComputedStyle(fixedcoveragecheckstep3result).display === 'none';
                fixedcoveragecheckstep3result.style.display = isHidden ? 'block' : 'none';
                });*/
                //Step3 Coverage Check Toggle End*/
                $('.searchanotheraddrs').on('click', function (e) {
                    $(".vha-scj-allsteps").addClass("displaynone");
                    $(".vha-scj-step2").removeClass("displaynone");
                });

                $('.searchanotheraddrsfx').on('click', function (e) { //vinay: for fixed
                    $(".vha-fixed-result-container").addClass("displaynone");
                    $(".vha-coverage-address-fx").removeClass("displaynone");
                    if ($('#selectexistingAddressfx').length > 0) {
                        updateselectAddress("selectexistingAddressfx");
                    }
                    fixedCoverageCheckStatus = "Y"; //dhana
                });

                //generateVHACards(vhaDevices);
                //updateCarousel(); // Recalculate on resize


                // windiow resize track for carousels
                /*   const $carousels = $(".vha-scj-carousel-container");

                if ($carousels.length && typeof ResizeObserver !== "undefined") {
                const resizeObserver = new ResizeObserver(entries => {
                entries.forEach(entry => {
                const $container = $(entry.target);
                const $parent = $container.closest(".carosuel-main");
                const dataId = $parent.data("id");
                if(dataId === 'mobile'){
                //  MobilecurrentIndex = 0;
                updateCarousel(dataId, MobilecurrentIndex);
                }
                if(dataId === 'tablet'){
                // TabletcurrentIndex = 0;
                updateCarousel(dataId, TabletcurrentIndex);
                }
                if(dataId === 'accessory'){
                // TabletcurrentIndex = 0;
                updateCarousel(dataId, AccessorycurrentIndex);
                }



                });
                });

                $carousels.each(function () {
                resizeObserver.observe(this);
                });
                }	 */

            }

            DFASalesCalculatorSSJViewPR.prototype.EndLife = function () {
                SiebelAppFacade.DFASalesCalculatorSSJViewPR.superclass.EndLife.apply(this, arguments);
            }

            /*functions calls*/
            function VHACovergaeCheck() {
                if (sResp != "" || sManualAddrOutput != "") {
                    var gnafpid = sManualAddrOutput?.childArray?.[0]?.propArray?.gnafPid ?? sResp?.address?.id;
                    var longi = sManualAddrOutput?.childArray?.[0]?.propArray?.Longitude ?? sResp?.address?.geometry?.coordinates?.[0];
                    var lati = sManualAddrOutput?.childArray?.[0]?.propArray?.Latitude ?? sResp?.address?.geometry?.coordinates?.[1];
					//Marvin: Added to capture coverage check lati and longi.
					ccLatitude = lati;
					ccLongitude = longi;
					
                    if (gnafpid != "" || (longi != "" && lati != "")) {
                        var nser = SiebelApp.S_App.GetService("VF BS Process Manager");
                        var nInputs = SiebelApp.S_App.NewPropertySet();
                        nInputs.SetProperty("Service Name", "VHA Store Pickup Reservation Service Sales Calc");
                        nInputs.SetProperty("role", "VCS");

                        nInputs.SetProperty("GNAFId", gnafpid);
                        //nInputs.SetProperty("longitude", sResp.address.geometry.coordinates[0]); //??
                        nInputs.SetProperty("longitude", longi);
                        nInputs.SetProperty("latitude", lati);
                        nInputs.SetProperty("fixlocid", fixlocid); //vinay
                        //SiebelApp.S_App.SetProfileAttr("Testlan", sResp.address.geometry.coordinates[0]);
                        //SiebelApp.S_App.SetProfileAttr("Testlog", sResp.address.geometry.coordinates[1]);
                        nInputs.SetProperty("Method Name", "CoverageCheck");
                        var ROups = nser.InvokeMethod("Run Process", nInputs);
                        var s4G,
                        s5G,
                        s5Gsa,
                        s5Gnsa;
                        var resultCov = [];
                        for (let i = 0; i < ROups.GetChildByType("ResultSet").childArray[1].childArray.length; i++) {
                            var curPropArr = ROups.GetChildByType("ResultSet").childArray[1].childArray[i].propArray;
                            resultCov.push(curPropArr);
                        }
                        var suiURL = SiebelApp.S_App.GetProfileAttr("URL1");
                        const arrSite = [...new Set(resultCov.map(x => x.Site))];
                        arrSite.forEach(function (item1, index) {
                            var arrNetwork = resultCov.filter(function (a) {
                                return a.Site == item1;
                            });
                            arrNetwork.forEach(function (item2, index) {
                                if (item2.PropName != "") {
                                    switch (item1) {
                                    case "4G/5G Home Internet":
                                        switch (item2.PropName) {
                                        case "is4G":
                                            MapShed.FWA.f4G.is4G = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is5G":
                                            MapShed.FWA.f5G.is5G = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is5Gsa":
                                            MapShed.FWA.f5GSA.is5Gsa = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is5Gnsa":
                                            MapShed.FWA.f5GNSA.is5Gnsa = item2.PropValue == "true" ? true : false;
                                            break;
                                        };
                                        break;
                                    case "Mobile Coverage": //"mobilestatus":
                                        switch (item2.PropName) {
                                        case "is5Gindoor":
                                            MapShed.Mobile.m5G.indoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is5Goutdoor":
                                            MapShed.Mobile.m5G.outdoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is5GindoorNsa":
                                            MapShed.Mobile.m5GNSA.indoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is5GoutdoorNsa":
                                            MapShed.Mobile.m5GNSA.outdoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is5GindoorSa":
                                            MapShed.Mobile.m5GSA.indoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is5GoutdoorSa":
                                            MapShed.Mobile.m5GSA.outdoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is4Gindoor":
                                            MapShed.Mobile.m4G.indoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is4Goutdoor":
                                            MapShed.Mobile.m4G.outdoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is4GindoorNsa":
                                            MapShed.Mobile.m4GNSA.indoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is4GoutdoorNsa":
                                            MapShed.Mobile.m4GNSA.outdoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is4GindoorSa":
                                            MapShed.Mobile.m4GSA.indoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is4GoutdoorSa":
                                            MapShed.Mobile.m4GSA.outdoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is3Gindoor":
                                            MapShed.Mobile.m3G.indoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        case "is3Goutdoor":
                                            MapShed.Mobile.m3G.outdoor = item2.PropValue == "true" ? true : false;
                                            break;
                                        }
                                        break;
                                    default:
                                        break;
                                    }

                                }
                            });
                            var div = "";
                            switch (item1) {
                            case "4G/5G Home Internet":
                                var dVal = MapShed.FWA.f4G.is4G == true ? "4G - Available" : "4G - Not available";
                                var dCls = MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";
                                s4G = MapShed.FWA.f4G.is4G;
                                // Hari 31/may/2024
                                if (s4G == false) {
                                    $("#vha-sc-4G-Avl .vha-sc-coverageStatus").addClass("CSRed");
                                    $("#vha-sc-4G-home-status").text(dVal);
                                } else {
                                    $("#vha-sc-4G-Avl .vha-sc-coverageStatus").addClass("CSGreen");
                                    $("#vha-sc-4G-home-status").text(dVal);
                                }

                                var dVal = MapShed.FWA.f5G.is5G == true ? "5G - Available" : "5G - Not available";
                                var dCls = MapShed.FWA.f5G.is5G == true ? "ccmsGreen" : "ccmsRed";
                                s5G = MapShed.FWA.f5G.is5G;
                                if (s5G == false) {
                                    $("#vha-sc-5G-NA .vha-sc-coverageStatus").addClass("CSRed");
                                    $("#vha-sc-5G-home-status").text(dVal);
                                } else {
                                    $("#vha-sc-5G-NA .vha-sc-coverageStatus").addClass("CSGreen");
                                    $("#vha-sc-5G-home-status").text(dVal);
                                }

                                var dVal = MapShed.FWA.f5GNSA.is5Gnsa == true ? "5G NSA - Available" : "5G NSA - Not available";
                                var dCls = MapShed.FWA.f5GNSA.is5Gnsa == true ? "ccmsGreen" : "ccmsRed";

                                s5Gnsa = MapShed.FWA.f5GNSA.is5Gnsa;
                                if (s5Gnsa == false) {
                                    $("#vha-sc-5GNSA-NA .vha-sc-coverageStatus").addClass("CSRed");
                                    $("#vha-sc-5GNSA-home-status").text(dVal);
                                } else {
                                    $("#vha-sc-5GNSA-NA .vha-sc-coverageStatus").addClass("CSGreen");
                                    $("#vha-sc-5GNSA-home-status").text(dVal);
                                }

                                break;
                            case "Mobile Coverage": //"mobilestatus":
                                var m = MapShed.Mobile.m3G;
                                var dVal = m.indoor == true && m.outdoor == true ? "3G - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "3G - Outdoor Only" : m.indoor == true && m.outdoor == false ? "3G - Indoor Only" : "3G - No coverage";
                                var dCls = m.indoor == true && m.outdoor == true ? "ccmsGreen" : m.indoor == false && m.outdoor == true ? "ccmsOrange" : m.indoor == true && m.outdoor == false ? "ccmsOrange" : "ccmsRed";
                                MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";

                                if (dCls == "ccmsRed") {
                                    $("#vha-sc-3G-IO .vha-sc-coverageStatus").addClass("CSRed");
                                    $("#vha-sc-3G-IO-mobile").text(dVal);
                                } else if (dCls == "ccmsOrange") {
                                    $("#vha-sc-3G-IO .vha-sc-coverageStatus").addClass("CSOrange");
                                    $("#vha-sc-3G-IO-mobile").text(dVal);
                                } else {
                                    $("#vha-sc-3G-IO .vha-sc-coverageStatus").addClass("CSGreen");
                                    $("#vha-sc-3G-IO-mobile").text(dVal);
                                }

                                m = MapShed.Mobile.m4G;
                                var dVal = m.indoor == true && m.outdoor == true ? "4G - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "4G - Outdoor Only" : m.indoor == true && m.outdoor == false ? "4G - Indoor Only" : "4G - No coverage";
                                var dCls = m.indoor == true && m.outdoor == true ? "ccmsGreen" : m.indoor == false && m.outdoor == true ? "ccmsOrange" : m.indoor == true && m.outdoor == false ? "ccmsOrange" : "ccmsRed";
                                MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";
                                if (dCls == "ccmsRed") {
                                    $("#vha-sc-4G-IO .vha-sc-coverageStatus").addClass("CSRed");
                                    $("#vha-sc-4G-IO-mobile").text(dVal);
                                } else if (dCls == "ccmsOrange") {
                                    $("#vha-sc-4G-IO .vha-sc-coverageStatus").addClass("CSOrange");
                                    $("#vha-sc-4G-IO-mobile").text(dVal);
                                } else {
                                    $("#vha-sc-4G-IO .vha-sc-coverageStatus").addClass("CSGreen");
                                    $("#vha-sc-4G-IO-mobile").text(dVal);
                                }

                                m = MapShed.Mobile.m5G;
                                var dVal = m.indoor == true && m.outdoor == true ? "5G - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "5G - Outdoor Only" : m.indoor == true && m.outdoor == false ? "5G - Indoor Only" : "5G - No coverage";
                                var dCls = m.indoor == true && m.outdoor == true ? "ccmsGreen" : m.indoor == false && m.outdoor == true ? "ccmsOrange" : m.indoor == true && m.outdoor == false ? "ccmsOrange" : "ccmsRed";
                                MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";
                                if (dCls == "ccmsRed") {
                                    $("#vha-sc-5G-O .vha-sc-coverageStatus").addClass("CSRed");
                                    $("#vha-sc-5G-O-mobile").text(dVal);
                                } else if (dCls == "ccmsOrange") {
                                    $("#vha-sc-5G-O .vha-sc-coverageStatus").addClass("CSOrange");
                                    $("#vha-sc-5G-O-mobile").text(dVal);
                                } else {
                                    $("#vha-sc-5G-O .vha-sc-coverageStatus").addClass("CSGreen");
                                    $("#vha-sc-5G-O-mobile").text(dVal);
                                }

                                m = MapShed.Mobile.m5GNSA;
                                var dVal = m.indoor == true && m.outdoor == true ? "5G NSA - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "5G NSA - Outdoor Only" : m.indoor == true && m.outdoor == false ? "5G NSA - Indoor Only" : "5G NSA - No coverage";
                                var dCls = m.indoor == true && m.outdoor == true ? "ccmsGreen" : m.indoor == false && m.outdoor == true ? "ccmsOrange" : m.indoor == true && m.outdoor == false ? "ccmsOrange" : "ccmsRed";
                                MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";
                                if (dCls == "ccmsRed") {
                                    $("#vha-sc-5GNSA-NC .vha-sc-coverageStatus").addClass("CSRed");
                                    $("#vha-sc-5GNSA-NC-mobile").text(dVal);
                                } else if (dCls == "ccmsOrange") {
                                    $("#vha-sc-5GNSA-NC .vha-sc-coverageStatus").addClass("CSOrange");
                                    $("#vha-sc-5GNSA-NC-mobile").text(dVal);
                                } else {
                                    $("#vha-sc-5GNSA-NC .vha-sc-coverageStatus").addClass("CSGreen");
                                    $("#vha-sc-5GNSA-NC-mobile").text(dVal);
                                }

                                break;
                            }

                        });

                        var nwkmsg = "";
                        if (s4G == true || (s5G == true || s5Gnsa == true))
                            nwkmsg = "";
                        else
                            nwkmsg = "";
                    }
                }
            }
            function tssleep(ms) {
                return new Promise(function (resolve) {
                    return setTimeout(resolve, ms);
                });
            }
            function TriggerNBNAddress() {
                var sInterfaceCallBS = "Workflow Process Manager";
                var WFProcessName = "VHA Generic VBC";
                var BOMap = "VHA VBC Generic";
                var BO = "VHA VBC Generic";
                var BCMap = "List Of Values";
                var BC = "VF Transaction Settings";
                var sIntCallInputs = SiebelApp.S_App.NewPropertySet();
                var sIntCallOutputs = SiebelApp.S_App.NewPropertySet();

                var ser = SiebelApp.S_App.GetService(sInterfaceCallBS);
                sIntCallInputs.SetProperty("Service Name", sInterfaceCallBS);
                sIntCallInputs.SetProperty("Method Name", "Run Process");

                //sIntCallInputs.SetProperty("SessionId",sessionId);
                sIntCallInputs.SetProperty("ProcessName", WFProcessName);
                sIntCallInputs.SetProperty("BusObjectMap", BOMap);
                sIntCallInputs.SetProperty("BusObject", BO);
                sIntCallInputs.SetProperty("BusCompMap", BCMap);
                sIntCallInputs.SetProperty("BusComp", BC);
                sIntCallInputs.SetProperty("ManualSearch", 'Y');
                sIntCallInputs.SetProperty("TransactionName", "VHA NBN Query Address");
                sIntCallInputs.SetProperty("TransactionType", "VBC_QUERY");
                sIntCallInputs.SetProperty("LOVType", "VHA_NBN_TOUCHPOINT");

                var sRespUnitType = addrResp.address.properties.complex_unit_type;
                var sRespUnitIden = addrResp.address.properties.complex_unit_identifier;
                var sRespComType = addrResp.address.properties.complex_level_type;
                var sStreet1 = addrResp.address.properties.street_number_1;
                var sStreet2 = addrResp.address.properties.street_number_2;
                var sLotIden = addrResp.address.properties.lot_identifier;

                var sFloorType = (sRespUnitType !== null) ? sRespUnitType : (sRespUnitIden !== null) ? "Unit" : sRespComType;
                var sFloor = (sRespUnitType !== null) ? sRespUnitIden : (sRespUnitIden !== null) ? sRespUnitIden : sRespComType;
                var sStreetNum = (sStreet1 === null) ? "LOT" + sLotIden : (sStreet2 !== null) ? sStreet1 + "-" + sStreet2 : sStreet1;

                sFloorType = (sFloorType != null) ? mCamelCase(sFloorType) : "";
                sFloor = (sFloor != null) ? mCamelCase(sFloor) : "";

                var sSuburb = addrResp.address.properties.locality_name;
                var sStreetName = addrResp.address.properties.street_name;
                var sStreetType = addrResp.address.properties.street_type_description;
                var sBuildingName = addrResp.address.properties.site_name;
                var sUnitType = sFloorType;
                var sUnitNumber = sFloor;
                var sBuildingNumber = sStreetNum;
                var sPostcode = addrResp.address.properties.postcode;
                var sState = addrResp.address.properties.state_territory;
				//Marvin: Added to capture coverage check lati and longi.
				ccLatitude = addrResp.address.geometry.coordinates[0];
				ccLongitude = addrResp.address.geometry.coordinates[1];

                sSuburb = (sSuburb != null) ? sSuburb : "";
                sStreetName = (sStreetName != null) ? sStreetName : "";
                sStreetType = (sStreetType != null) ? sStreetType : "";
                sBuildingName = (sBuildingName != null) ? sBuildingName : "";
                sStreetType = (sStreetType != null) ? mCamelCase(sStreetType) : "";
                sRespUnitType = (sRespUnitType != null) ? mCamelCase(sRespUnitType) : "";
                sRespComType = (sRespComType != null) ? mCamelCase(sRespComType) : "";

                function mCamelCase(str) {
                    var sWrdsArr = str.split(' ');
                    str = "";
                    $.each(sWrdsArr, function (ind, val) {
                        if (ind != 0)
                            str = str + " " + val[0].toUpperCase() + val.toLowerCase().substring(1);
                        else
                            str = str + val[0].toUpperCase() + val.toLowerCase().substring(1);
                    });
                    return str;
                }

                sIntCallInputs.SetProperty("Value", "VHANBNAddressMapQASNewCustomer");
                sIntCallInputs.SetProperty("PropSet1", sSuburb);
                sIntCallInputs.SetProperty("PropSet2", sStreetName);
                sIntCallInputs.SetProperty("PropSet3", sStreetType);
                sIntCallInputs.SetProperty("PropSet4", sBuildingName);
                sIntCallInputs.SetProperty("PropSet5", sUnitType);
                sIntCallInputs.SetProperty("PropSet6", sUnitNumber);
                sIntCallInputs.SetProperty("PropSet7", sBuildingNumber);
                sIntCallInputs.SetProperty("PropSet8", sPostcode);
                sIntCallInputs.SetProperty("PropSet9", sState);
                sIntCallInputs.SetProperty("PropSet10", "");
                sIntCallInputs.SetProperty("PropSet11", "");
                sIntCallInputs.SetProperty("PropSet12", "");
                sIntCallInputs.SetProperty("PropSet13", "");
                sIntCallInputs.SetProperty("PropSet14", "");
                sIntCallInputs.SetProperty("PropSet15", "");
                sIntCallInputs.SetProperty("PropSet16", "");

                var ser = SiebelApp.S_App.GetService("VF BS Process Manager");
                //sIntCallInputs = SiebelApp.S_App.NewPropertySet();
                sIntCallInputs.SetProperty("Service Name", "VHA Sales Calculator BS");
                sIntCallInputs.SetProperty("Method Name", "VHAOneSQRESTAPI");
                sIntCallInputs.SetProperty("PropSet27", "XYZ");
                sIntCallInputs.SetProperty("PropSet26", "Addr");
                sIntCallInputs.SetProperty("PropSet10", addrResp.address.properties.street_number_1);
                sIntCallInputs.SetProperty("PropSet23", addrResp.address.properties.address_identifier);
                sIntCallInputs.SetProperty("PropSet24", addrResp.address.geometry.coordinates[1]);
                sIntCallInputs.SetProperty("PropSet25", addrResp.address.geometry.coordinates[0]);

                if (SiebelApp.S_App.GetProfileAttr("MultiaddLocID") != "") {
                    sIntCallInputs.SetProperty("NBN Location Id", SiebelApp.S_App.GetProfileAttr("MultiaddLocID"));
                    TheApplication().SetProfileAttr("PickLocId", SiebelApp.S_App.GetProfileAttr("MultiaddLocID"));

                    sIntCallInputs.SetProperty("suburb", SiebelApp.S_App.GetProfileAttr("Locality Suburb Name"));
                    sIntCallInputs.SetProperty("streetName", SiebelApp.S_App.GetProfileAttr("Street Road Name"));
                    sIntCallInputs.SetProperty("streetType", sStreetType);
                    sIntCallInputs.SetProperty("buildingName", sBuildingName);
                    sIntCallInputs.SetProperty("unitType", SiebelApp.S_App.GetProfileAttr("Unit Type"));
                    sIntCallInputs.SetProperty("unitNumber", SiebelApp.S_App.GetProfileAttr("Unit Number"));
                    sIntCallInputs.SetProperty("streetNumber", SiebelApp.S_App.GetProfileAttr("Street Road Number1"));
                    sIntCallInputs.SetProperty("postcode", SiebelApp.S_App.GetProfileAttr("Post Code"));
                    sIntCallInputs.SetProperty("state", SiebelApp.S_App.GetProfileAttr("State Territory Code"));
                    sIntCallInputs.SetProperty("allotmentNumber", SiebelApp.S_App.GetProfileAttr("Lot Number"));

                    sIntCallInputs.SetProperty("streetNumber", SiebelApp.S_App.GetProfileAttr("Secondary Road Number"));
                    sIntCallInputs.SetProperty("streetName", SiebelApp.S_App.GetProfileAttr("Secondary Road Name"));
                    sIntCallInputs.SetProperty("streetType", SiebelApp.S_App.GetProfileAttr("Secondary Road Type Code"));
                    sIntCallInputs.SetProperty("secondaryComplexName", SiebelApp.S_App.GetProfileAttr("Secondary Site Building Name"));
                    sIntCallInputs.SetProperty("buildingLevelType", SiebelApp.S_App.GetProfileAttr("Level Type"));
                    sIntCallInputs.SetProperty("buildingLevelNumber", SiebelApp.S_App.GetProfileAttr("Level Number"));
                }

                var OutputsResp = ser.InvokeMethod("Run Process", sIntCallInputs);

                if (SiebelApp.S_App.GetProfileAttr("MultiAddr") == 'Y' && SiebelApp.S_App.GetProfileAttr("MultiaddLocID") == "") {
                    var multiAddData = OutputsResp.GetChild(0).GetChild(0).GetChild(0).GetChild(0).GetChild(0).childArray;
                    if (multiAddData != undefined) {
                        var selectth = '<div class="main-bg-grey mt-5 pt-3 mutiAddressPopup" id="HomeAuthent" style="z-index: 9999;position: relative;"><div id="table-myModal" class="modal"><div class="table-modal-content" style="height:80%;overflow-y: scroll;"><h4 class="fs-1 pb-4 pl-4"><strong>Select a Address</strong></h4><div><span class="vha-popup-close mt-n65px mt-1 ml-668px vhaAddressClose" id="vha-ret-table-close-btn">X</span></div><div class="fs-1 fw-bold pb-4 ll-4"></div><table class="table table-bordered width-80p bg-white vha-ret-table-authen"><thead><tr><th>Address</th><th>Network</th><th>Location ID</th><th>Select</th></tr></thead><tbody></tbody></table><button class="skip vha-ret-popup-close-btn-home vhaAddressClose" id="vha-cont-prof-skipbtn-home">Cancel</button></div></div></div>';
                        $('body').append(selectth);

                        $.each(multiAddData, function (index, item) {
                            var row = $("<tr class='siebui-form' data-index='0' data-item=''>").attr("data-index", index);

                            if (item.propArray['NBN Location Id'].substring(0, 3) == "LOC") {
                                var networkName = "NBN"
                            } else if (item.propArray['NBN Location Id'].substring(0, 3) == "OPC") {
                                var networkName = "OPTICOMM"
                            } else {
                                var networkName = "VISION"
                            }

                            var multiUnitType = item.propArray['Unit Type'] !== undefined ? item.propArray['Unit Type'] : "";
                            var multiUnitNum = item.propArray['Unit Number'] !== undefined ? item.propArray['Unit Number'] + ", " : "";
                            var multiUnitNumber = item.propArray['Unit Number'] !== undefined ? item.propArray['Unit Number'] : "";
                            var multiStNum = item.propArray['Street Road Number1'] !== undefined ? item.propArray['Street Road Number1'] : "";
                            var multiStName = item.propArray['Street Road Name'] !== undefined ? item.propArray['Street Road Name'] : "";
                            var multiStRdType = item.propArray['Street Road Type Code'] !== undefined ? item.propArray['Street Road Type Code'] + ", " : "";
                            var multiSubrub = item.propArray['Locality Suburb Name'] !== undefined ? item.propArray['Locality Suburb Name'] : "";
                            var multiStTeritCode = item.propArray['State Territory Code'] !== undefined ? item.propArray['State Territory Code'] : "";
                            var multiPostCode = item.propArray['Post Code'] !== undefined ? item.propArray['Post Code'] : "";
                            var multiLotNum = item.propArray['Lot Number'] !== undefined ? "Lot " + item.propArray['Lot Number'] + ", " : "";
                            var multiLotNumber = item.propArray['Lot Number'] !== undefined ? item.propArray['Lot Number'] : "";
                            var multiLevelType = item.propArray['Level Type'] !== undefined ? item.propArray['Level Type'] : "";
                            var multiLevelNum = item.propArray['Level Number'] !== undefined ? item.propArray['Level Number'] : "";
                            if (multiLevelType != "" && multiLevelNum != "") {
                                var multiLevel = "(" + multiLevelType + multiLevelNum + ")";
                            } else if (multiLevelType == "" && multiLevelNum != "") {
                                var multiLevel = "(" + multiLevelType + ")";
                            } else if (multiLevelType != "" && multiLevelNum == "") {
                                var multiLevel = "(" + multiLevelNum + ")";
                            } else {
                                var multiLevel = "";
                            }
                            var multiAddSiteBuildName = item.propArray['Address Site Building Name'] !== undefined ? item.propArray['Address Site Building Name'] : "";
                            var multiSecRoadNum1 = item.propArray['Secondary Road Number1'] !== undefined ? item.propArray['Secondary Road Number1'] : "";
                            var multiSecRoadNum2 = item.propArray['Secondary Road Number2'] !== undefined ? "-" + item.propArray['Secondary Road Number2'] + ", " : "";
                            var mulSecroadNumber = multiSecRoadNum1 + multiSecRoadNum2;
                            var multiSecRoadName = item.propArray['Secondary Road Name'] !== undefined ? item.propArray['Secondary Road Name'] : "";
                            var multiSecRoadTypeCode = item.propArray['Secondary Road Type Code'] !== undefined ? item.propArray['Secondary Road Type Code'] + ", " : "";
                            var multiSecSiteBuildName = item.propArray['Secondary Site Building Name'] !== undefined ? item.propArray['Secondary Site Building Name'] : "";

                            row.append($("<td style='vertical-align:middle'>").text(multiUnitType + " " + multiUnitNum + multiLotNum + multiStNum + " " + multiStName + " " + multiStRdType + multiSubrub + " " + multiStTeritCode + " " + multiPostCode + mulSecroadNumber + " " + multiSecRoadName + " " + multiSecRoadTypeCode + " " + multiSecSiteBuildName + " " + multiLevel));

                            row.append($("<td style='vertical-align:middle'>").text(networkName));
                            row.append($("<td style='vertical-align:middle'>").text(item.propArray['NBN Location Id']));
                            row.append($("<td class='mceField'><button type='button' class='siebui-ctrl-btn siebui-icon-selectAddress  appletButton multiSelectBtn' data-lid='" + item.propArray['NBN Location Id'] + "' data-sroadn1='" + multiStNum + "' data-sroadn='" + multiStName + "' data-subrub='" + multiSubrub + "' data-utype='" + multiUnitType + "' data-unumber='" + multiUnitNumber + "' data-stcode='" + multiStTeritCode + "' data-sttypecode='" + multiStRdType + "'  data-pocode='" + multiPostCode + "' data-lotNum='" + multiLotNumber + "'  data-secRdNum='" + mulSecroadNumber + "' data-multiSecRoadTypeName='" + multiSecRoadName + "'  data-multiSecRoadTypeCode='" + multiSecRoadTypeCode + "' data-multisecBuildName='" + multiSecSiteBuildName + "'   data-multisecLevelType='" + multiLevelType + "'     data-multisecLevelNum='" + multiLevelNum + "'  id='multiSelectAddBtn' name='Select' data-display='Select' tabindex='0' title='Select' aria-label='Select' ><span>Select</span></button>"));

                            $(".vha-ret-table-authen tbody").append(row);
                        });

                        $(".vhaAddressClose").on("click", function () {
                            $(".mutiAddressPopup").addClass("displaynone");
                            $('.mutiAddressPopup').remove();
                        });
                        $('.multiSelectBtn').on('click', function () {
                            $(".mutiAddressPopup").addClass("displaynone");
                            //updateSelectedNBNAddress($(this).attr("data-lid"));
                            $('.mutiAddressPopup').remove();
                            SiebelApp.S_App.SetProfileAttr("MultiaddLocID", $(this).attr("data-lid"));

                            SiebelApp.S_App.SetProfileAttr("Street Road Number1", $(this).attr("data-sroadn1"));
                            SiebelApp.S_App.SetProfileAttr("Street Road Name", $(this).attr("data-sroadn"));
                            SiebelApp.S_App.SetProfileAttr("Locality Suburb Name", $(this).attr("data-subrub"));
                            SiebelApp.S_App.SetProfileAttr("State Territory Code", $(this).attr("data-stcode"));
                            SiebelApp.S_App.SetProfileAttr("Unit Type", $(this).attr("data-utype"));
                            SiebelApp.S_App.SetProfileAttr("Unit Number", $(this).attr("data-unumber"));
                            SiebelApp.S_App.SetProfileAttr("Post Code", $(this).attr("data-pocode"));
                            SiebelApp.S_App.SetProfileAttr("Street Road Type Code", $(this).attr("data-sttypecode"));

                            SiebelApp.S_App.SetProfileAttr("Lot Number", $(this).attr("data-lotNum"));
                            //SiebelApp.S_App.SetProfileAttr("Secondary Road Number1",$(this).attr("data-secRdNum1"));
                            SiebelApp.S_App.SetProfileAttr("Secondary Road Number", $(this).attr("data-mulSecroadNumber"));
                            SiebelApp.S_App.SetProfileAttr("Secondary Road Name", $(this).attr("data-multiSecRoadTypeName"));
                            SiebelApp.S_App.SetProfileAttr("Secondary Road Type Code", $(this).attr("data-multiSecRoadTypeCode"));
                            SiebelApp.S_App.SetProfileAttr("Secondary Site Building Name", $(this).attr("data-multisecBuildName"));
                            SiebelApp.S_App.SetProfileAttr("Level Type", $(this).attr("data-multisecLevelNum"));
                            SiebelApp.S_App.SetProfileAttr("Level Number", $(this).attr("data-sttypecode"));

                            TriggerNBNAddress();
                        })
                    }
                } // edded multi address
                else if (SiebelApp.S_App.GetProfileAttr("MultiaddLocID") != "") {
                    SiebelApp.S_App.SetProfileAttr("MultiaddLocID", "");
                }
                $('#servClass').text(OutputsResp.childArray[0].propArray.ServiceClass);
                $('#Techval').text(OutputsResp.childArray[0].propArray.AccessTech);
                var CustNBN = OutputsResp.childArray[0].propArray.CustNBN;
                Maxattainablespeed = OutputsResp.childArray[0].propArray.OneSQMAS;
                PriorityNetwork = OutputsResp.childArray[0].propArray.PriorityNetwork;
                var NBNAddress = OutputsResp.childArray[0].propArray.NBNAddress;
                var NBNAvlWholeSaler = OutputsResp.childArray[0].propArray.NBNAvlWholeSaler;
                Technologytype = OutputsResp.childArray[0].propArray.AccessTech;
                var LocID = OutputsResp.childArray[0].propArray.LocID;
                var NewDevlop = OutputsResp.childArray[0].propArray.NBNCharge;
                var Fiberavail = OutputsResp.childArray[0].propArray.FibreConnectServiceable;
                var ServiceClass = OutputsResp.childArray[0].propArray.ServiceClass;
                if (OutputsResp.childArray[0].propArray.CustNBN == "Yes") {
                    $('#fixedAvailable').text("Fixed connection is available");
                } else {
                    $('#fixedAvailable').text("Fixed connection is not available");
                }

                $('#preferredwholesaler').text(PriorityNetwork);
                $('#preferredwholesalerfx').text(PriorityNetwork)
                $('#serviceClass').text(ServiceClass);
                $('#serviceClassfx').text(ServiceClass);
                if (PriorityNetwork === "NBN") {
                    $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`); //added by vinay kumar
                    $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`);
                    $('.fixednbndetails').text(PriorityNetwork + " details");
                    $('.fixnbndetails').text(PriorityNetwork + " details");
                } else if (PriorityNetwork === "VISION") {
                    $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`); //added by vinay kumar
                    $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`);

                    $('.fixednbndetails').text(PriorityNetwork + " details");
                    $('.fixnbndetails').text(PriorityNetwork + " details");
                } else if (PriorityNetwork === "OPTICOMM") {

                    $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`); //added by vinay kumar
                    $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`);
                    $('.fixednbndetails').text(PriorityNetwork + " details");
                    $('.fixnbndetails').text(PriorityNetwork + " details");
                } else {
                    $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`); //added by vinay kumar
                    $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`);
                    $('.fixednbndetails').hide();
                    $('.fixnbndetails').hide();
                }
                const existAddress = document.getElementById('selectwholesaler');
                existAddress.innerHTML = '';
                const opt = document.createElement('option');
                opt.value = "";
                opt.text = "Select";
                opt.setAttribute('disabled', 'true');
                opt.setAttribute('selected', 'true');
                opt.setAttribute('hidden', 'true');
                opt.setAttribute('required', 'true');
                existAddress.appendChild(opt);
                const opt1 = document.createElement('option');
                opt1.value = PriorityNetwork;
                opt1.text = PriorityNetwork;
                existAddress.appendChild(opt1);

                $('#internetlocationID').text(LocID);
                $('#internetlocationIDfx').text(LocID);
                if (NewDevlop != "" && NewDevlop != null) {
                    $('#newdevelopment').text('$' + NewDevlop);
                    $('#newdevelopmentfx').text('$' + NewDevlop);
                } else {
                    $('#newdevelopment').text(NewDevlop);
                    $('#newdevelopmentfx').text(NewDevlop);
                }
                $('#technologytype').text(Technologytype);
                $('#technologytypefx').text(Technologytype);
                $('#maxattainablespeed').text(Maxattainablespeed);
                $('#maxattainablespeedfx').text(Maxattainablespeed);
                $('#fibreupgrade').text(Fiberavail);
                $('#fibreupgradefx').text(Fiberavail);
                $('#fixedresultfound').addClass('displaynone'); //added by vinay kumar
                fixedPlansRendering(); //fixedplans - dhana
            }
            //Jeeten: fetch customer Details and render
            function fetchCustomerDetails(AccountId) {
                if (AccountId) {
                    var BS = SiebelApp.S_App.GetService("Workflow Process Manager");
                    var Inputs = SiebelApp.S_App.NewPropertySet();
                    Inputs.SetProperty("ProcessName", "VHA SSJ Sales Calculator Get Customer Details WF");
                    Inputs.SetProperty("AccId", AccountId);
                    var Output = BS.InvokeMethod("RunProcess", Inputs);
                    var custDetails = Output.GetChildByType("ResultSet");
                    if (custDetails) {
                        //var custHtml = `<div class="vha-cust-sec"><div class="vha-cust-details-sec"><div class="vha-cust-fields">Name</div><div class="vha-cust-f-vals">`+custDetails.propArray.Name.replace(/,/g, "")+`</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Active services 1</div><div class="vha-cust-f-vals">`+custDetails.propArray.ActiveServices+`</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Approved services</div><div class="vha-cust-f-vals">`+custDetails.propArray.ApprovedServices+`</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Equipment limit remaining</div><div class="vha-cust-f-vals">`+custDetails.propArray.RemainingEquipmentLimit+`</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Credit check status</div><div class="vha-cust-f-vals">`+custDetails.propArray.CreditCheckStatus+`</div></div></div>`;
                        var custHtml = `<div class="vha-cust-sec"><div class="vha-cust-details-sec"><div class="vha-cust-fields">Name :</div><div class="vha-cust-f-vals">` + custDetails.propArray.Name.replace(/,/g, "") + `</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Active services :</div><div class="vha-cust-f-vals">` + custDetails.propArray.ActiveServices + `</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Approved services :</div><div class="vha-cust-f-vals">` + custDetails.propArray.ApprovedServices + `</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Equipment limit remaining :</div><div class="vha-cust-f-vals">` + custDetails.propArray.RemainingEquipmentLimit + `</div></div><div class="vha-cust-details-sec"><div class="vha-cust-fields">Credit check status :</div><div class="vha-cust-f-vals">` + custDetails.propArray.CreditCheckStatus + `</div></div></div>`;
                        var newHtml = `<div class="vha-cust-sec onlynew"><div class="vha-cust-details-sec"><div class="vha-cust-fields">Quote number </div><div class="vha-cust-f-vals onlynew">` + SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Parent Order Form Applet'].GetBusComp().GetFieldValue("Order Number") + `&ensp;` `</div></div></div>`;
                        $('#vha-scj-cust-details').children().remove();
                        $('#vha-scj-cust-details').append(custHtml);

                    }
                } else {
                    setTimeout(() => {
                        var custHtml = `<div class="vha-cust-sec onlynew"><div class="vha-cust-details-sec"><div class="vha-cust-fields">Name </div><div class="vha-cust-f-vals onlynew">` + SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Parent Order Form Applet'].GetBusComp().GetFieldValue("VHA Cust First Name") + `&ensp;` + SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Parent Order Form Applet'].GetBusComp().GetFieldValue("VHA Cust Last Name") + `</div></div></div>`;
                        $('#vha-scj-cust-details').children().remove();
                        $('#vha-scj-cust-details').append(custHtml);
                        var newHtml = `<div class="vha-cust-sec onlynew"><div class="vha-cust-details-sec"><div class="vha-cust-fields">Quote number </div><div class="vha-cust-f-vals onlynew">` + SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Parent Order Form Applet'].GetBusComp().GetFieldValue("Order Number") + `</div></div></div>`;
                        $('#vha-scj-cust-details').append(newHtml);
                        remainingEquipmentLimitCheck = 0;
                    }, 1000);
                }
            }
            //Render Existing Services section: Jeeten
            function fetchExistingServices(AccountId) {
                if (AccountId) {}
            }

            //tablets search
            function Tabletsearch() {
                let tabletmodels = Tabletdata.map((dev) => (dev.name));
                $(".vha-scj-search-tablet").autocomplete({
                    source: tabletmodels.map(function (a) {
                        return {
                            label: a,
                            value: a,
                            type: "TabletsSearch"
                        };
                    }),
                    minLength: 0,
                    select: selectAutoCompleteVal
                });

            }
            //reset tiles
            function ResetDeviceTiles() {
                getDeviceData();
                //reset mobiles
                filteredDevices = DevicesGrouped; /*sowmya-6340*/
                $('.scj-filtermobiles').prop('checked', true);
                //$('.scj-filtermobiles[value="Apple"]').prop("checked", true);
                //CreateDeviceTiles(filteredDevices, "mobile");
                MobilecurrentIndex = 0;
                updateCarousel('mobile', MobilecurrentIndex);
                $(`.vha-scj-mobiletab .current-plan-warning-box`).addClass("displaynone");

                //reset Tablets
                filteredTablets = Tabletdata; /*sowmya-6340*/
                $('.scj-filtertablets').prop('checked', true);
                //$('.scj-filtertablets[value="Apple"]').prop("checked", true);
                //CreateDeviceTiles(filteredTablets, "tablet");
                TabletcurrentIndex = 0;
                updateCarousel('tablet', TabletcurrentIndex);
                $(`.vha-scj-tablets-tab .current-plan-warning-box`).addClass("displaynone");

                ActiveTab = "accessory";
                //reset Accessory
                filteredAccessories = Accessoriesdata; /*sowmya-6340*/
                $('.scj-filteraccessories').prop('checked', true);
                //$('.scj-filteraccessories[value="Apple"]').prop("checked", true);
                //CreateAccessoryTiles(filteredAccessories);
                AccessorycurrentIndex = 0;
                updateCarousel('accessory', AccessorycurrentIndex);
                $(`.vha-scj-accessory-tab .current-plan-warning-box`).addClass("displaynone");

                ActiveTab = "Wearble";
                //reset wearbles
                filteredWearables = Wearablesdata;
                $('.scj-filterwearbles').prop('checked', true);
                //$('.scj-filterwearbles[value="Apple"]').prop('checked', true);
                //CreateWearbleTiles(filteredWearables,"Wearble");
                WearblecurrentIndex = 0;
                updateCarousel('Wearble', WearblecurrentIndex);
                $(`.vha-scj-wearbles-tab .current-plan-warning-box`).addClass("displaynone");

                //reset fixed modem
                filteredmodems = ModemData;
                $('.scj-filtermodem').prop("checked", true);
                FixedmodemIndex = 0;
                updateCarousel('fixedModem', FixedmodemIndex);
                $(`.vha-scj-st3-fx-devicestabs .current-plan-warning-box`).addClass("displaynone");

                $('.vha-scj-st3-mb-devicestabs input[type="text"]').val('');
                $('.vha-scj-shipp-postal-chckbx').prop('checked', false);

                //toggle Reset
                $('.current-plan-toggle-switch').addClass('displaynone');
                $('.show-current-device-toggle').prop('checked', false);
                $('.exsiting-cust-curr-devInfo').removeClass('ssj-one-column ssj-two-column');
                $('.exsiting-cust-curr-devInfo').addClass('ssj-one-column');
                $('.existing-services-info-main').addClass('displaynone');

                ActiveTab = "mobile";
            }
            function MobilesGrouping(devices) {
                const groupedProducts = {}; // grouping objects
                devices.forEach(item => {

                    const props = item.propArray;
                    const name = props.Source_Product_Name;

                    if (!groupedProducts[name]) {
                        groupedProducts[name] = {
                            name,
                            make: props.Make,
                            storage: new Set(),
                            colour: new Set(),
                            paymentTerm: new Set(),
                            variants: [],
                            lowestVariant: null,
                            highestVariant: null
                        };
                    }

                    const group = groupedProducts[name];

                    group.storage.add(props.Capacity);
                    group.colour.add(props.Color);
                    group.paymentTerm.add(props.Contract_Type);
                    group.variants.push(props);

                    const price = parseFloat(props.RRP_Inc_Gst);
                    if (!isNaN(price)) {
                        if (!group.lowestVariant || price < parseFloat(group.lowestVariant.RRP_Inc_Gst)) {
                            group.lowestVariant = props;
                        }
                        if (!group.highestVariant || price > parseFloat(group.highestVariant.RRP_Inc_Gst)) {
                            group.highestVariant = props;
                        }
                    }
                });

                //final grouping
                DevicesGrouped = Object.values(groupedProducts).map(product => ({
                            name: product.name,
                            make: product.make,
                            storage: Array.from(product.storage),
                            colour: Array.from(product.colour),
                            paymentTerm: Array.from(product.paymentTerm),
                            variants: product.variants,
                            rrpMin: parseFloat(product.lowestVariant?.RRP_Inc_Gst || 0),
                            rrpMax: parseFloat(product.highestVariant?.RRP_Inc_Gst || 0),
                            lowestPriceConfig: {
                                price: product.lowestVariant?.RRP_Inc_Gst,
                                color: product.lowestVariant?.Color,
                                capacity: product.lowestVariant?.Capacity,
                                productCode: product.lowestVariant?.Product_Code,
                                image: product.lowestVariant?.Image,
                                recommendedColor: product.lowestVariant?.RecommendedColor,
                                devicetype: product.lowestVariant?.Type
                            },
                            highestPriceConfig: {
                                price: product.highestVariant?.RRP_Inc_Gst,
                                color: product.highestVariant?.Color,
                                capacity: product.highestVariant?.Capacity,
                                productCode: product.highestVariant?.Product_Code,
                                image: product.highestVariant?.Image,
                                recommendedColor: product.highestVariant?.RecommendedColor,
                                devicetype: product.highestVariant?.Type
                            }
                        }));
            }
            function TabletsGrouping(devices) {
                const groupedProducts = {}; // grouping objects
                devices.forEach(item => {

                    const props = item.propArray;
                    const name = props.Source_Product_Name;

                    if (!groupedProducts[name]) {
                        groupedProducts[name] = {
                            name,
                            make: props.Make,
                            storage: new Set(),
                            colour: new Set(),
                            paymentTerm: new Set(),
                            variants: [],
                            lowestVariant: null,
                            highestVariant: null
                        };
                    }

                    const group = groupedProducts[name];

                    group.storage.add(props.Capacity);
                    group.colour.add(props.Color);
                    group.paymentTerm.add(props.Contract_Type);
                    group.variants.push(props);

                    const price = parseFloat(props.RRP_Inc_Gst);
                    if (!isNaN(price)) {
                        if (!group.lowestVariant || price < parseFloat(group.lowestVariant.RRP_Inc_Gst)) {
                            group.lowestVariant = props;
                        }
                        if (!group.highestVariant || price > parseFloat(group.highestVariant.RRP_Inc_Gst)) {
                            group.highestVariant = props;
                        }
                    }
                });

                //final grouping
                Tabletdata = Object.values(groupedProducts).map(product => ({
                            name: product.name,
                            make: product.make,
                            storage: Array.from(product.storage),
                            colour: Array.from(product.colour),
                            paymentTerm: Array.from(product.paymentTerm),
                            variants: product.variants,
                            rrpMin: parseFloat(product.lowestVariant?.RRP_Inc_Gst || 0),
                            rrpMax: parseFloat(product.highestVariant?.RRP_Inc_Gst || 0),
                            lowestPriceConfig: {
                                price: product.lowestVariant?.RRP_Inc_Gst,
                                color: product.lowestVariant?.Color,
                                capacity: product.lowestVariant?.Capacity,
                                productCode: product.lowestVariant?.Product_Code,
                                image: product.lowestVariant?.Image,
                                recommendedColor: product.lowestVariant?.RecommendedColor,
                                devicetype: product.lowestVariant?.Type
                            },
                            highestPriceConfig: {
                                price: product.highestVariant?.RRP_Inc_Gst,
                                color: product.highestVariant?.Color,
                                capacity: product.highestVariant?.Capacity,
                                productCode: product.highestVariant?.Product_Code,
                                image: product.highestVariant?.Image,
                                recommendedColor: product.highestVariant?.RecommendedColor,
                                devicetype: product.highestVariant?.Type
                            }
                        }));
            }
            //fetch device data
            function getDeviceData(plancode = "") {
                var ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                var Inputs = SiebelApp.S_App.NewPropertySet();
                Inputs.SetProperty("ProcessName", "VHA DFA Product Info Process");
					   if (vVHANewOrg == "TPG" || vVHANewOrg == "iiNet")
					   	{
							 Inputs.SetProperty("Type", "Connect sim only");
						}
						else
						{					
							 if(currentRLI[0].SrvType === "Upgrade Service")
						   Inputs.SetProperty("Type", "Upgrade");
					   	         else					
							 Inputs.SetProperty("Type", "Connect with device");
					    	}
					    Inputs.SetProperty("OrgName", SiebelApp.S_App.GetProfileAttr("VHANewOrg"));
                let SrcType;
                let devicefiltertype;
                let planfiltertype; //dhana
                if (plancode === '') {
                    SrcType = "All";
						   if (vVHANewOrg == "TPG" || vVHANewOrg == "iiNet")
							{
								devicefiltertype = "UniqueSIMOPlan";
							}
							else
							{
								if (currentRLI[0].SrvType === "Upgrade Service") {
							  devicefiltertype = ["RRPInsUniqueDevice", "UpgUniqueDevice"];
							  planfiltertype = ["UpgUniquePlan", "RRPInsUniquePlan", "UniqueSIMOPlan","UniqueRPC"]; //dhana
							} else {
							  devicefiltertype = ["UniqueDevice"];
							  planfiltertype = ["UniquePlan","UniqueSIMOPlan"];
							}
							}

                } else {
                    SrcType = "Plan_Code";
                    Inputs.SetProperty("SrcVal", plancode);
                    if (currentRLI[0].SrvType === "Upgrade Service") {
                        devicefiltertype = ["Upgrade RRP on Installment", "Upgrade to New plan"];
                    } else
                        devicefiltertype = ["Connect with device"];
                }

                Inputs.SetProperty("SrcType", SrcType);
                var Output = ser.InvokeMethod("RunProcess", Inputs);
                // let jsondevices = Output.childArray[0].childArray[0].childArray[0].childArray.filter((obj)=> (obj.propArray.Type === devicefiltertype));
                let jsondevices = Output.childArray[0].childArray[0].childArray[0].childArray.filter(obj => devicefiltertype.includes(obj.propArray.Type));
                let mobilesData = jsondevices.filter(obj => obj.propArray.Plan_Type === 'Voice');
                let TabletsData = jsondevices.filter(obj => obj.propArray.Plan_Type === 'MBB');
                //terminate if no devices after select Plan
                if (jsondevices.length === 0) {
                    //alert("No Devices matching for selected Plan");
                    $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).removeClass("displaynone");
                    $(`.vha-scj-tabs-cont-main .current-plan-warning-box .warning-text`).text("No Devices matching for selected Plan.");
                    //return false;
                }
                $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).addClass("displaynone");
                MobilesGrouping(mobilesData);
                TabletsGrouping(TabletsData);
                //console.log("dhana getting in get device");
                if (currentRLI[0].mobilePlanfirst === 'N' && plancode === "") {
                    let jsonAllplans ="";
								propositionInitialized = "N";
								if (vVHANewOrg == "TPG" || vVHANewOrg == "iiNet")
									jsonAllplans = Output.childArray[0].childArray[0].childArray[0].childArray.filter((obj)=> (obj.propArray.Type ==="UniqueSIMOPlan"));
								else{
									 //jsonAllplans = Output.childArray[0].childArray[0].childArray[0].childArray.filter((obj)=> (obj.propArray.Type ==="UniquePlan"));
									 //jsonAllplans = Output.childArray[0].childArray[0].childArray[0].childArray.filter((obj)=> (obj.propArray.Type ==="UniquePlan" || obj.propArray.Type ==="UniqueSIMOPlan" ));	
							jsonAllplans = Output.childArray[0].childArray[0].childArray[0].childArray.filter(obj => planfiltertype.includes(obj.propArray.Type));
								}
							let  dedupedPlans = removeDuplicatePlans(jsonAllplans); //dhana CM-6359
							jsonplans = dedupedPlans.filter(obj => obj.propArray.Plan_Type === "Voice");
							jsonTabletMbbPlans = dedupedPlans.filter(obj => obj.propArray.Plan_Type === "MBB");
							//jsonFixedPlans = jsonAllplans.filter(obj => obj.propArray.Plan_Type === "");
							displayPlans(jsonplans, "mobile");
                }

                //mobiles search suggestions
                let devicemodels = DevicesGrouped.map((dev) => (dev.name));
                $(".vha-scj-search-mobile").autocomplete({
                    source: devicemodels.map(function (a) {
                        return {
                            label: a,
                            value: a,
                            type: "GlobalDeviceSearch"
                        };
                    }),
                    minLength: 0,
                    select: selectAutoCompleteVal
                });

            }
            function groupWearables() {
                var ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                var Inputs = SiebelApp.S_App.NewPropertySet();
                Inputs.SetProperty("ProcessName", "VHA DFA Product Info Process");
				Inputs.SetProperty("Type", "Wearable");
				Inputs.SetProperty("OrgName", SiebelApp.S_App.GetProfileAttr("VHANewOrg"));
                var Output = ser.InvokeMethod("RunProcess", Inputs);
                let Data = Output?.GetChildByType("ResultSet")?.childArray[0]?.childArray[0]?.childArray;

                const groupedWearablesMap = {};

                Data.forEach((item) => {
                    const props = item.propArray;
                    //const name = props["VHA Product Name"];
                    const name = props["VHA Model"];
                    if (!groupedWearablesMap[name]) {
                        groupedWearablesMap[name] = {
                            name,
                            make: props["VHA Make"],
                            model: props["VHA Model"],
                            colour: new Set(),
                            band: new Set(),
                            bandSize: new Set(),
                            caseSize: new Set(),
                            variants: [],
                            rrpMin: null,
                            rrpMax: null,
                            lowestPriceConfig: null,
                            highestPriceConfig: null,
                        };
                    }

                    const group = groupedWearablesMap[name];
                    group.colour.add(props["VHA SMS Colour"]);
                    group.band.add(props["VHA Band"]);
                    group.bandSize.add(props["VHA Band Size"]);
                    group.caseSize.add(props["VHA Case Size"]);
                    group.variants.push(props);

                    const rrp = parseFloat(props["VHA RRP Inc GST"]);
                    if (!isNaN(rrp)) {
                        if (!group.rrpMin || rrp < group.rrpMin) {
                            group.rrpMin = rrp;
                            group.lowestPriceConfig = props;
                        }
                        if (!group.rrpMax || rrp > group.rrpMax) {
                            group.rrpMax = rrp;
                            group.highestPriceConfig = props;
                        }
                    }
                });

                Wearablesdata = Object.values(groupedWearablesMap).map((group) => ({
                            ...group,
                            colour: Array.from(group.colour),
                            band: Array.from(group.band),
                            bandSize: Array.from(group.bandSize),
                            caseSize: Array.from(group.caseSize),
                        }));

                let Weardata = Wearablesdata.map(obj => obj.name);
                $(".vha-scj-search-Wearble").autocomplete({
                    source: Weardata.map(function (a) {
                        return {
                            label: a,
                            value: a,
                            type: "SecondaryDevice"
                        };
                    }),
                    minLength: 0,
                    select: selectAutoCompleteVal
                });
            }
            //create Wearbles tiles : Hari
            function CreateWearbleTiles(devices, targetedtab, sortBy = "priceLow", highlightedDevice = null) {
                let deviceCareSelect;
                let WearblesInsurance;
                if (currentRLI[0].SrvType === "Upgrade Service")
                    WearblesInsurance = secondaryUpgrade;
                else
                    WearblesInsurance = secondaryConnect;

                if (WearblesInsurance.length > 0) {
                    deviceCareSelect = `
						  <select class="vha-scj-devicecare-select vha-scj-dropdown">
							<option value="" selected>None</option>
							${WearblesInsurance.map(item => `
							  <option value="${item.Name}" data-price="${item.Price}">
								${item.Name}
							  </option>
							`).join("")}
						  </select>
						`;
                } else {
                    deviceCareSelect = `
							  <select class="vha-scj-devicecare-select vha-scj-dropdown">
								<option value="" selected>None</option>
							  </select>
							`;
                }

                const $carouselMain = $(`.carosuel-main[data-id="${ActiveTab}"]`);
                if (devices.length === 0) {
                    $carouselMain.find('.vha-scj-no-devices-box').removeClass('displaynone');
                } else {
                    $carouselMain.find('.vha-scj-no-devices-box').addClass('displaynone');
                }
                // const $carousel = $("#vha-scj-carousel");
                const paymentTerms = ["12", "24", "36"];
                const defaultPaymentTerm = "36";
                let image = "images/custom/default-device-ssj.webp";
                const $carousel = $(`.carosuel-main[data-id="${targetedtab}"] .vha-scj-carousel`);
                $carousel.empty();
                devices.forEach((device) => {
                    let config;

                    switch (sortBy) {
                    case "popular":
                        config = device.popularConfig;
                        break;

                    case "LatestRelease":
                        config = device.latestReleaseConfig;
                        break;

                    case "priceHigh":
                        config = device.highestPriceConfig;
                        break;

                    case "priceLow":
                    default:
                        config = device.lowestPriceConfig;
                        break;
                    }

                    // transform devices
                    //  const config = useHighestPrice ? device.highestPriceConfig : device.lowestPriceConfig;
                    let totalCost;
                    let monthlyPrice;
                    let recommendedColor;
                    let productCode;
                    let BandSize;
                    let Band;
                    let CaseSize;

                    if (sortBy === "highlightcard") {
                        totalCost = parseFloat(highlightedDevice?.UI__RRP__Inc__GST || 0);
                        monthlyPrice = (totalCost / parseInt(defaultPaymentTerm)).toFixed(2);
                        recommendedColor = highlightedDevice?.UI__Color;
                        recommendedcapacity = highlightedDevice?.UI__Capacity;
                        productCode = highlightedDevice?.Item__Code;
                    } else {
                        totalCost = parseFloat(config['VHA RRP Inc GST'] || 0);
                        monthlyPrice = (totalCost / parseInt(defaultPaymentTerm)).toFixed(2);
                        recommendedColor = config['VHA SMS Colour'];
                        productCode = config['Product Code'];
                        BandSize = config['VHA Band Size'];
                        Band = config['VHA Band'];
                        CaseSize = config['VHA Case Size'];

                    }
                    //append dropdown values
                    image = VHAAppUtilities.GetDevicePix(device.name, device.colour[0], "Wearable"); //Marvin: Added to read the image based device name.
                    const bandSizeSelect = `<select class="vha-scj-band-size-select">
						  ${device.bandSize.map((size) => `<option value="${size}" data-band-size="${size}" ${size === BandSize ? "selected" : ""}>${size}</option>`).join("")}
						</select>`;

                    const caseSizeSelect = `<select class="vha-scj-case-size-select">
						  ${device.caseSize.map((size) => `<option value="${size}" data-case-size="${size}" ${size === CaseSize ? "selected" : ""}>${size}</option>`).join("")}
						</select>`;

                    const bandSelect = `<select class="vha-scj-band-select">
						  ${device.band.map((band) => `<option value="${band}" data-band="${band}" ${band === Band ? "selected" : ""}>${band}</option>`).join("")}
						</select>`;

                    // Colour dropdown with data-colour
                    const colourSelect = `<select class="vha-scj-colour-select">
										 ${device.colour.map((c) => `<option value="${c}" data-colour="${c}" ${c === recommendedColor ? "selected" : ""}>${c}</option>`).join("")}
									   </select>`;

                    // Payment term dropdown with data-term
                    const paymentSelect = `<select class="vha-scj-payment-tr-select">
										 ${paymentTerms.map((p) => `<option value="${p}" data-term="${p}" ${p === defaultPaymentTerm ? "selected" : ""}>${p}</option>`).join("")}
									   </select>`;

                    const card = `<div class="vha-scj-card" data-product-id="${productCode}">
									   <img src="${image}" alt="${device.name}" class="vha-scj-img" />
									  <hr class="vha-scj-line2">
										 <div class="vha-scj-info">
											   <div class="d-flex justify-content-between">
												 <div class="vha-scj-phone-details">
													  <span class="vha-scj-make">
														 ${device.make}<br />
														 <strong class="vha-scj-model">${device.name}</strong>
													   </span>
				   
													 <div class="vha-scj-stock" style="display: none;">
													   <span class="stock-check-success"></span>
													   <span class="vha-scj-stock-status">
														   ${device.stock ? "In Stock" : "Out of Stock"}
													   </span>
												   </div>
												 </div>
												 <span class="vertical-divider"></span>
												 <div class="vha-scj-price">
													   <p> 
													   From : <br />
														   <strong class="device-monthly-price">$${formatNumber(monthlyPrice)}</strong> per month<br />
														   <strong class="device-total-cost">$${formatNumber(totalCost)}</strong> min. cost over <span class="vha-scj-emi-term">${defaultPaymentTerm}</span> months
													   </p>                 
												 </div>
											   </div>
											 <div class="d-flex justify-content-between">
												 <label>Colour</label>
												   ${colourSelect}
											 </div>
											 <div class="d-flex justify-content-between">
												 <label>Case size</label>
												   ${caseSizeSelect}
											 </div>
											 <div class="d-flex justify-content-between">
												 <label>Band</label>
												   ${bandSelect}
											 </div>
											  <div class="d-flex justify-content-between">
												 <label>Band size</label>
													${bandSizeSelect}
											 </div>
											 <div class="d-flex justify-content-between">
												 <label>Payment term</label>
												  ${paymentSelect}
											 </div>
											 								
											<!-- Quantity Selector (no label) -->
									<!--		<div class="vha-scj-quantity displaynone">
											   
												<div class="qty-box">
													<button class="qty-btn vha-scj-quantity-minus">-</button>
													<input type="text" value="1" class="qty-input" readonly />
													<button class="qty-btn vha-scj-quantity-plus">+</button>
												</div>
												
											</div>
											<hr class="vha-scj-line2" /> -->
											<!-- Device Care Dropdown -->
											<div class="vha-scj-device-care-field d-flex justify-content-between">
												<label>Device care</label>
												${deviceCareSelect}
											</div>
											<hr class="vha-scj-line2" />

											<!-- Delivery Date -->
											<div class="vha-delivery-div d-flex displaynone">Estimated delivery date <label class="vha-scj-delivery-date"></label></div>

											<!-- Check Store Stock Button -->
											<div class="vha-scj-check-stock-field d-flex justify-content-between">
												<label>Store stock</label>
												<button class="vha-scj-check-stock-store">Check store stock</button>
											</div>
											 <button class="vha-scj-select-btn">Select</button>
										 </div>
									 </div>
									 `;
                    $carousel.append(card);
                });

                if (targetedtab === "Wearble") {
                    //WearblecurrentIndex = 0;
                    //updateCarousel(targetedtab, WearblecurrentIndex);
                }

                if (sortBy === "highlightcard") {
                    const $carouselMain = $(`.carosuel-main[data-id="${targetedtab}"]`);
                    const $card = $carouselMain.find(`.vha-scj-card[data-product-id="${highlightedDevice?.Item__Code}"]`);
                    if ($card.length) {
                        $carouselMain.find(".vha-scj-card").removeClass("selected-card");
                        $carouselMain.find(".vha-scj-select-btn").removeClass("selected-card-btn").text("Select");
                        $card.addClass("selected-card");
                        $card.find(".vha-scj-select-btn").addClass("selected-card-btn").text("Selected");
                    }
                }

                //call to show stock status :Hari
                // let visibleMobileCodes = getVisibleProductCodes();
                //callStockCheckWorkflow(visibleMobileCodes);
            }
            //create Accesory tiles : Hari
            function CreateAccessoryTiles(jsonAccessory) {
                const $carouselMain = $(`.carosuel-main[data-id="${ActiveTab}"]`);
                if (jsonAccessory.length === 0) {
                    $carouselMain.find('.vha-scj-no-devices-box').removeClass('displaynone');
                } else {
                    $carouselMain.find('.vha-scj-no-devices-box').addClass('displaynone');
                }
                const $carousel = $('.carosuel-main[data-id="accessory"] .vha-scj-carousel');
                $carousel.empty();
                $('.vha-ssj-items-num').text('0');
                const accPayTerm = $('.vha-accessory-pay-term').val();
                jsonAccessory.forEach(item => {
                    const props = item.propArray;

                    const Make = props.Make || "";
                    const DeviceName = props["Device Name"] || "";
                    const Model = props.Model || "";
                    const ProductCode = props["Product Code"] || "";
                    const RRP = (props.RRP / parseInt(accPayTerm)) || "0";
                    const Status = props.Status || "Inactive";
                    const VHAVendor = props["VHA Vendor"] || "";
                    const actRRP = props.RRP || "0";
		            const totalCost = parseInt(RRP*accPayTerm);

                    //const Image = "images/custom/default-device-ssj.webp";
                    const Image = VHAAppUtilities.GetDevicePix(DeviceName, "", "Accessory"); //Marvin: Added to read the image based device name.
                    const card = `
							<div class="vha-scj-card" data-product-id="${ProductCode}">
								 <img src="${Image}" alt="${DeviceName}" class="vha-scj-img" />
								<hr class="vha-scj-line2" />
								<div class="vha-scj-info">
									 <div class="d-flex justify-content-between">
										<div class="vha-scj-phone-details">

											<span class="vha-scj-make">
												${Make}<br />
												<span class="vha-scj-model"><strong>${DeviceName}</strong></span>
											</span>

											<div class="vha-scj-stock" style="display: none;">
												<span class="stock-check-success"></span>
												<span class="vha-scj-stock-status">
													${"In Stock" ? "In Stock" : "Out of Stock"}
												</span>
											</div>
										</div>
										<span class="vertical-divider"></span>
										<div class="vha-scj-price">
											<p>
												From : <br />
												<strong class="device-total-cost" AccRrp="${actRRP}">$${formatNumber(RRP)}</strong> per month<br />
												<strong class="accessories-total-cost">$${formatNumber(totalCost)}</strong> min. cost over <span class="vha-scj-accessories-term">${accPayTerm}</span>  months
											</p>
										</div>
									</div>
									<div class="d-flex vha-model-prod-vendor displaynone">
										<label style="width:130px"><strong>Model</strong></label>
										<label class="">${Model}</label>
									</div>
									<div class="d-flex vha-model-prod-vendor displaynone">
										<label style="width:130px"><strong>Product code</strong></label>
										<label class="vha-scj-product-code">${ProductCode}</label>
									</div>
									<div class="d-flex vha-model-prod-vendor displaynone">
										<label style="width:130px"><strong>Vendor</strong></label>
										${VHAVendor}
									</div>
																	
									<!-- Quantity Selector (no label) -->
									<div class="vha-scj-quantity displaynone">
									   
										<div class="qty-box">
											<button class="qty-btn vha-scj-quantity-minus">
											<img src="images/custom/menu-icons/minus_20x20.svg" id="accessory-minus-icon">
											</button>
											<input type="text" value="1" class="qty-input" readonly />
											<button class="qty-btn vha-scj-quantity-plus">
											<img src="images/custom/Plus.svg" id="accessory-plus-icon">
											</button>
										</div>
										
									</div>


									
                                     <hr class="vha-scj-line2" />
									<!-- Device Care Dropdown -->
									<div class="vha-scj-device-care-field d-flex justify-content-between displaynone">
										<label>Device care</label>
										<select class="vha-scj-dropdown">
											<option value="None">None</option>
											<option value="Standard">Standard</option>
											<option value="Premium">Premium</option>
										</select>
									</div>

									<!-- HR below device care -->
									<hr class="vha-scj-line2 displaynone" />

									<!-- Delivery Date -->
									<div class="vha-delivery-div d-flex">Estimated delivery date <label class="vha-scj-delivery-date"></label></div>

									<!-- Check Store Stock Button -->
									<!--<div class="vha-scj-check-stock-field d-flex justify-content-between">
										<label>Store stock</label>
										<button class="vha-scj-check-stock-store">Check store stock</button>
									</div> -->

									<button class="vha-scj-select-btn">Select <span class="vha-selectbtn-accessory" style="
"><img src="images/custom/Plus.svg" id="accessory-select-plus-icon"></span></button>
								</div>
							</div>
						`;

                    $carousel.append(card);
                });

                // AccessorycurrentIndex = 0;
                // updateCarousel('accessory',AccessorycurrentIndex);
                //stock status
                //   let visibleMobileCodes = getVisibleProductCodes();
                //	callStockCheckWorkflow(visibleMobileCodes);
            }

            function CreateFixedModemTiles(jsonAccessory) {
                const $carouselMain = $(`.carosuel-main[data-id="${ActiveTab}"]`);
                if (jsonAccessory.length === 0) {
                    $carouselMain.find('.vha-scj-no-devices-box').removeClass('displaynone');
                } else {
                    $carouselMain.find('.vha-scj-no-devices-box').addClass('displaynone');
                }
                const $carousel = $('.carosuel-main[data-id="fixedModem"] .vha-scj-carousel');
                $carousel.empty();
                // $('.vha-ssj-items-num').text('0');
                jsonAccessory.forEach(item => {
                    //const props = item.propArray;

                    /*const Make = item.BrandName || "";
                    const DeviceName = item.ProductName || "";
                    //const Model = props.Model || "";
                    const ProductCode = item.productCode || "";
                    const RRP = item.Price || "0";
                    //const Status = props.Status || "Inactive";
                    const Description = item.Description || "";*/

                    const Make = item.propArray.sMake || "";
                    const DeviceName = item.propArray.sSrcProdName || "";
                    const ProductCode = item.propArray.sProdCode || "";
                    const RRP = item.propArray.sRRPInGST || "0";
                    const Description = item.propArray.Description || "";

                    //const Image = "images/custom/default-device-ssj.webp";
                    const Image = VHAAppUtilities.GetDevicePix(DeviceName, "", "Accessory"); //Marvin: Added to read the image based device name.
                    const card = `
							<div class="vha-scj-card" data-product-id="${ProductCode}">
								 <img src="${Image}" alt="${DeviceName}" class="vha-scj-img" />
								<hr class="vha-scj-line2" />
								<div class="vha-scj-info">
									 <div class="d-flex justify-content-between">
										<div class="vha-scj-phone-details">

											<span class="vha-scj-make">
												${Make}<br />
												<span class="vha-scj-model"><strong>${DeviceName}</strong></span>
											</span>

											<div class="vha-scj-stock" style="display: none;">
												<span class="stock-check-success"></span>
												<span class="vha-scj-stock-status">
													${"In Stock" ? "In Stock" : "Out of Stock"}
												</span>
											</div>
										</div>
										<span class="vertical-divider"></span>
										<div class="vha-scj-price">
											<p>
												From : <br />
												<strong class="device-total-cost">$${formatNumber(RRP)}</strong> Per Month <br/>
												<p>${Description}</p>
											</p>
										</div>
									</div>
									
									 <hr class="vha-scj-line2" />								
									


									
                                    

									
									<!-- Delivery Date -->
									<div class="vha-delivery-div d-flex">Estimated delivery date <label class="vha-scj-delivery-date"></label></div>

									<!-- Check Store Stock Button -->
									<div class="vha-scj-check-stock-field d-flex justify-content-between">
										<label>Store stock</label>
										<button class="vha-scj-check-stock-store">Check store stock</button>
									</div>

									<button class="vha-scj-select-btn">Select +</button>
								</div>
							</div>
						`;

                    $carousel.append(card);
                });

            }

            //elastic search url
            function elasticSearchurl(param) {
                var searchKey = "";
                var sESEndPoint = "";
                switch (param) {
                case "Plan":
                    searchKey = currentRLI.SrvType == "Upgrade Service" ? "upgdvcplan" : "condvcplan";
                    break;
                case "DevicePlan":
                    if (currentRLI.SrvType == "Upgrade Service")
                        if (currentRLI.UpgradeOfferType == "Upgrade to New Plan")
                            searchKey = "upgdvcplan";
                        else if (currentRLI.UpgradeOfferType == "Resign" || currentRLI.UpgradeOfferType == "Upgrade RRP on Instalment")
                            searchKey = "upgoutrit";
                        else
                            searchKey = "condvcplan";
                    else
                        searchKey = "condvcplan";
                    break;
                case "Device":
                    /*  if (currentRLI.SrvType == "Upgrade Service")
                    if (currentRLI.UpgradeOfferType == "Upgrade to New Plan")
                    searchKey = "upgdvcplan";
                    else if (currentRLI.UpgradeOfferType == "Resign" || currentRLI.UpgradeOfferType == "Upgrade RRP on Instalment")
                    searchKey = "upgoutrit";
                    else
                    searchKey = "condvc";
                    else
                    searchKey = "condvc"; */
                    searchKey = "condvc";
                    break;
                case "SimOnlyPlan":
                    if (currentRLI.UpgradeOfferType == "Upgrade to New Plan") //Vasavi added if cond for Sales Calc prod Issue#3
                        searchKey = "upgdvcplan";
                    else
                        searchKey = "consimoplan";
                    break;
                case "SecondaryDevice":
                    searchKey = "secondarydevices";
                    break;
                case "Accessories":
                    searchKey = "accessories";
                    break;
                }
                if (window.location.href.indexOf("partnerportal") > -1) {
                    sESEndPoint = window.location.href.substr(8, window.location.href.indexOf("/siebel/app/retail/enu?") - 8) + "/config";
                } else {
                    sESEndPoint = window.location.host + "/config";
                }
                sESEndPoint = sESEndPoint + "/" + searchKey + "/_search";
                return "https://" + sESEndPoint;
            }
            // update carousel prices
            function updatePricing($card) {
                const dataId = $card.closest('.carosuel-main').data('id');
                const modelName = $card.find(".vha-scj-model").text().trim();
                const selectedColor = $card.find(".vha-scj-colour-select").val();
                const selectedStorage = $card.find(".vha-scj-storage-select").val();
                const paymentTerm = $card.find(".vha-scj-payment-tr-select").val();

                //wearbles
                const bandsize = $card.find(".vha-scj-band-size-select").val();
                const band = $card.find(".vha-scj-band-select").val();
                const casesize = $card.find(".vha-scj-case-size-select").val();
                let data;
                if (dataId === 'mobile' || dataId === 'tablet') {

                    if (dataId === 'mobile')
                        data = DevicesGrouped;
                    else
                        data = Tabletdata;

                    const matchedDevice = data.find(device => device.name === modelName);
                    if (matchedDevice) {
                        //dhana
                        $(`.vha-scj-mobiletab .current-plan-warning-box`).addClass("displaynone");
                        $(`.vha-scj-tablets-tab .current-plan-warning-box`).addClass("displaynone");
                        const matchedVariant = matchedDevice.variants.find(variant =>
                                variant.Color === selectedColor && variant.Capacity === selectedStorage);
                        if (matchedVariant) {
                            //dhana
                            $(`.vha-scj-mobiletab .current-plan-warning-box`).addClass("displaynone");
                            $(`.vha-scj-tablets-tab .current-plan-warning-box`).addClass("displaynone");
                            const totalPrice = parseFloat(matchedVariant.RRP_Inc_Gst);
                            const monthlyPrice = (totalPrice / parseInt(paymentTerm)).toFixed(2);

                            $card.find(".device-monthly-price").text(`$${formatNumber(monthlyPrice)}`);
                            $card.find(".device-total-cost").text(`$${formatNumber(totalPrice)}`);
                            $card.attr("data-product-id", matchedVariant.Product_Code);
                            $card.attr("data-devicetype", matchedVariant.Type);
                            $card.find(".vha-scj-emi-term").text(`${paymentTerm}`);
                        } else {
                            // alert(`No variant found for ${selectedStorage} / ${selectedColor}`);
                            if (dataId === 'mobile') {
                                $(`.vha-scj-mobiletab .current-plan-warning-box`).removeClass("displaynone");
                                $(`.vha-scj-mobiletab .current-plan-warning-box .warning-text`).text(`No variant found for ${selectedStorage} / ${selectedColor}`);
                            }
                            if (dataId === 'tablet') {
                                $(`.vha-scj-tablets-tab .current-plan-warning-box`).removeClass("displaynone");
                                $(`.vha-scj-tablets-tab .current-plan-warning-box .warning-text`).text(`No variant found for ${selectedStorage} / ${selectedColor}`);
                            }
                        }
                    } else {
                        //alert(`No device found for model: ${modelName}`);
                        if (dataId === 'mobile') {
                            $(`.vha-scj-mobiletab .current-plan-warning-box`).removeClass("displaynone");
                            $(`.vha-scj-mobiletab .current-plan-warning-box .warning-text`).text(`No device found for model: ${modelName}`);
                        }
                        if (dataId === 'tablet') {
                            $(`.vha-scj-tablets-tab .current-plan-warning-box`).removeClass("displaynone");
                            $(`.vha-scj-tablets-tab .current-plan-warning-box .warning-text`).text(`No device found for model: ${modelName}`);
                        }
                    }
                }
                if (dataId === 'Wearble') {
                    const matchedDevice = Wearablesdata.find((device) => device.name === modelName);
                    if (matchedDevice) {
                        //dhana
                        $(`.vha-scj-wearbles-tab .current-plan-warning-box`).addClass("displaynone");
                        const matchedVariant = matchedDevice.variants.find((variant) => variant['VHA SMS Colour'] === selectedColor && variant['VHA Band'] === band && variant['VHA Band Size'] === bandsize && variant['VHA Case Size'] === casesize);
                        if (matchedVariant) {
                            //dhana
                            $(`.vha-scj-wearbles-tab .current-plan-warning-box`).addClass("displaynone");
                            const totalPrice = parseFloat(matchedVariant['VHA RRP Inc GST']);
                            const monthlyPrice = (totalPrice / parseInt(paymentTerm)).toFixed(2);

                            $card.find(".device-monthly-price").text(`$${formatNumber(monthlyPrice)}`);
                            $card.find(".device-total-cost").text(`$${formatNumber(totalPrice)}`);
                            $card.attr("data-product-id", matchedVariant['Product Code']);
                            $card.find(".vha-scj-emi-term").text(`${paymentTerm}`);
                        } else {
                            // alert(`No variant found try other variants`);
                            $(`.vha-scj-wearbles-tab .current-plan-warning-box`).removeClass("displaynone");
                            $(`.vha-scj-wearbles-tab .current-plan-warning-box .warning-text`).text(`No variant found try other variants`);
                        }

                    } else {
                        // alert(`No device found for model: ${modelName}`);
                        $(`.vha-scj-wearbles-tab .current-plan-warning-box`).removeClass("displaynone");
                        $(`.vha-scj-wearbles-tab .current-plan-warning-box .warning-text`).text(`No device found for model: ${modelName}`);
                    }

                }
            }

            function getCardsPerPage() {
                const width = window.innerWidth;
                if (width < 944)
                    return 3;
                if (width >= 944 && width <= 1365)
                    return 3;
                if (width >= 1366 && width <= 1919)
                    return 3;
                if (width >= 1920)
                    return 3;
            }
            function updateCarousel(dataId, currentIndex, sortBy = "priceLow", highlightedDevice = null) {
                const $carouselMain = $(`.carosuel-main[data-id="${dataId}"]`);
                const perPage = getCardsPerPage();

                // Update global filtered devices
                let devices = [];
                if (dataId === "mobile")
                    devices = filteredDevices;
                if (dataId === "tablet")
                    devices = filteredTablets;
                if (dataId === "accessory")
                    devices = filteredAccessories;
                if (dataId === "Wearble")
                    devices = filteredWearables;
                if (dataId === "fixedModem")
                    devices = filteredmodems;

                // Use global array length instead of DOM
                const total = devices.length; // or AlldevicesGrouped if that's your main array
                const maxIndex = Math.max(0, total - perPage);
                currentIndex = Math.min(currentIndex, maxIndex);

                // Update global index
                if (dataId === "mobile")
                    MobilecurrentIndex = currentIndex;
                if (dataId === "tablet")
                    TabletcurrentIndex = currentIndex;
                if (dataId === "accessory")
                    AccessorycurrentIndex = currentIndex;
                if (dataId === "Wearble")
                    WearblecurrentIndex = currentIndex;
                if (dataId === "fixedModem")
                    FixedmodemIndex = currentIndex;

                // Slice and render only visible devices
                const start = currentIndex;
                const end = Math.min(currentIndex + perPage, total);
                const visibleDevices = devices.slice(start, end);

                // Render the current page
                if (dataId === "mobile")
                    CreateDeviceTiles(visibleDevices, dataId, sortBy, highlightedDevice);
                if (dataId === "tablet")
                    CreateDeviceTiles(visibleDevices, dataId, sortBy, highlightedDevice);
                if (dataId === "accessory")
                    CreateAccessoryTiles(visibleDevices);
                if (dataId === "Wearble")
                    CreateWearbleTiles(visibleDevices, dataId, sortBy);
                if (dataId === "fixedModem")
                    CreateFixedModemTiles(visibleDevices, "", sortBy);

                // Pagination text
                const startText = total === 0 ? 0 : currentIndex + 1;
                const endText = Math.min(currentIndex + perPage, total);
                $carouselMain.find(".vha-scj-pagination-info").text(`${startText} - ${endText} of ${total} items`);

                // Buttons
                $carouselMain.find(".vha-scj-prev-btn").prop("disabled", currentIndex === 0);
                $carouselMain.find(".vha-scj-next-btn").prop("disabled", currentIndex + perPage >= total);

                // Layout
                const $carousel = $carouselMain.find(".vha-scj-carousel");
                if (total <= perPage) {
                    $carousel.css({
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    });
                } else {
                    $carousel.css({
                        display: "grid",
                        gridTemplateColumns: `repeat(${perPage}, 1fr)`,
                    });
                }
                if (dataId != "fixedModem") {

                    let visibleMobileCodes = getVisibleProductCodes();
                    callStockCheckWorkflow(visibleMobileCodes);
                }
            }

            //filter devices
            /*function filterByBrand(brand) {
            const commonBrands = ["apple", "samsung", "google"];

            if (brand.toLowerCase() === "other") {
            return DevicesGrouped.filter(device =>
            !commonBrands.includes(device.make.toLowerCase())
            );
            } else {
            return DevicesGrouped.filter(device =>
            device.make.toLowerCase() === brand.toLowerCase()
            );
            }
            } */

            //Json journey copy node and set journey
            function jsonHandler(toDo, inpParams) {
                switch (toDo) {
                case "AddRLI":
                    /*  scJson.QuoteHeader.RootItem.filter(function (item) {
                    return item.Mode === "Edit";
                    }).length >= 1 ? alert("RootItem found in Edit mode") : copyRLI();

                    function copyRLI() {
                    currentRLI = JSON.parse(JSON.stringify(OriginalJSON().QuoteHeader.RootItem[0]));
                    currentRLI.Id = 'QLI-' + Number((scJson.QuoteHeader.RootItem.length) + 1);
                    currentRLI.Mode = "Edit";
                    currentRLI.Action = "Add";
                    currentRLI.SrvType = "New Service";
                    scJson.QuoteHeader.RootItem.push(currentRLI);
                    //alert("New RootItem created");
                    } */

                    break;
                case "NewJson":
                    scJson = JSON.parse(JSON.stringify(OriginalJSON()));
                    currentRLI = [];
                    currentRLI.push(scJson.QuoteHeader.RootItem[0]);
                    scJson.QuoteHeader.RootItem = [];
                    // currentRLI.Id = 'QLI-' + Number((scJson.QuoteHeader.RootItem.length - 1) + 1);
                    currentRLI[0].Id = 'QLI-' + (scJson.QuoteHeader.RootItem.length + 1);

                    break;
                case "Set-NewCustomer-NewService":
                    scJson.QuoteHeader.CustomerType = "New";
                    scJson.QuoteHeader.QuoteJourney = "Connect";
                    currentRLI[0].Mode = "Edit";
                    currentRLI[0].Action = "Add";
                    currentRLI[0].SrvType = "New Service";
                    break;
                case "Set-ExistingCustomer-NewService":
                    scJson.QuoteHeader.CustomerType = "Existing";
                    scJson.QuoteHeader.QuoteJourney = "Connect";
                    currentRLI[0].Mode = "Edit";
                    currentRLI[0].Action = "Add";
                    currentRLI[0].SrvType = "New Service";
                    break;
                case "Set-ExistingCustomer-Upgrade":
                    scJson.QuoteHeader.CustomerType = "Existing";
                    scJson.QuoteHeader.QuoteJourney = "Upgrade";
                    currentRLI[0].Mode = "Edit";
                    currentRLI[0].Action = "Existing";
                    currentRLI[0].SrvType = "Upgrade Service";
                    // currentRLI.AssetId = inpParams.AssetId;
                    // currentRLI.MSISDN = inpParams.msisdn;
                    break;
                }
            }

            function filterByBrands(brands, tab = "") {
                if (tab === "")
                    tab = ActiveTab;

                const commonBrands = ["apple", "samsung", "google"];
                switch (tab) {
                case "mobile": {
                        return DevicesGrouped.filter(device => {
                            const deviceBrand = device.make.toLowerCase();

                            // If "Other" is selected, include devices not in common brands
                            const includeOther = brands.includes("Other");

                            // Normalize selected brands to lowercase for comparison
                            const selectedBrands = brands.map(b => b.toLowerCase());

                            if (includeOther) {
                                return !commonBrands.includes(deviceBrand) || selectedBrands.includes(deviceBrand);
                            } else {
                                return selectedBrands.includes(deviceBrand);
                            }
                        });
                        break;
                    }
                case "tablet": {
                        return Tabletdata.filter(device => {
                            const deviceBrand = device.make.toLowerCase();

                            // If "Other" is selected, include devices not in common brands
                            const includeOther = brands.includes("Other");

                            // Normalize selected brands to lowercase for comparison
                            const selectedBrands = brands.map(b => b.toLowerCase());

                            if (includeOther) {
                                return !commonBrands.includes(deviceBrand) || selectedBrands.includes(deviceBrand);
                            } else {
                                return selectedBrands.includes(deviceBrand);
                            }
                        });
                        break;
                    }
                case "accessory": {
                        return Accessoriesdata.filter(device => {
                            const deviceBrand = device.propArray.Make.toLowerCase();

                            // If "Other" is selected, include devices not in common brands
                            const includeOther = brands.includes("Other");

                            // Normalize selected brands to lowercase for comparison
                            const selectedBrands = brands.map(b => b.toLowerCase());

                            if (includeOther) {
                                return !commonBrands.includes(deviceBrand) || selectedBrands.includes(deviceBrand);
                            } else {
                                return selectedBrands.includes(deviceBrand);
                            }
                        });
                        break;
                    }
                case "Wearble": {
                        return Wearablesdata.filter(device => {
                            const deviceBrand = device.make.toLowerCase();

                            // If "Other" is selected, include devices not in common brands
                            const includeOther = brands.includes("Other");

                            // Normalize selected brands to lowercase for comparison
                            const selectedBrands = brands.map(b => b.toLowerCase());

                            if (includeOther) {
                                return !commonBrands.includes(deviceBrand) || selectedBrands.includes(deviceBrand);
                            } else {
                                return selectedBrands.includes(deviceBrand);
                            }
                        });
                        break;
                    }

                case "fixedModem": {
                        return ModemData.filter(device => {
                            const deviceBrand = device.propArray.sMake.toLowerCase();

                            // If "Other" is selected, include devices not in common brands
                            const includeOther = brands.includes("Other");

                            // Normalize selected brands to lowercase for comparison
                            const selectedBrands = brands.map(b => b.toLowerCase());

                            if (includeOther) {
                                return !commonBrands.includes(deviceBrand) || selectedBrands.includes(deviceBrand);
                            } else {
                                return selectedBrands.includes(deviceBrand);
                            }
                        });
                        break;
                    }

                default:
                    break;
                }

            }

            // device care wf
            function DeviceCareWF() {
                let bsRespCheck1 = SiebelApp.S_App.GetService("VF BS Process Manager");
                let psInputs1 = SiebelApp.S_App.NewPropertySet();
                let psOutputs1 = SiebelApp.S_App.NewPropertySet();
                psInputs1.SetProperty("Service Name", "Workflow Process Manager");
                psInputs1.SetProperty("Method Name", "RunProcess");
                psInputs1.SetProperty("ProcessName", "VHA SSJ Get Details BC Generic WF");
                psInputs1.SetProperty("Scenario", "DeviceCareProdDetails");
                psOutputs1 = bsRespCheck1.InvokeMethod("Run Process", psInputs1);

                //devicesInsurance = psOutputs1.GetChildByType("ResultSet").childArray[0].childArray.map(obj => obj.propArray).filter(obj => obj.DeviceType === 'Primary Device');
                //WearblesInsurance = psOutputs1.GetChildByType("ResultSet").childArray[0].childArray.map(obj => obj.propArray).filter(obj => obj.DeviceType === 'Secondary Device');
                const resultSet = psOutputs1?.GetChildByType("ResultSet");
                const childArray = resultSet?.childArray?.[0]?.childArray || [];

                const items = childArray.map((obj) => obj?.propArray);

                primaryConnect = items.filter((o) => o.DeviceType === "Primary Device" && o.Category === "Connect");
                primaryUpgrade = items.filter((o) => o.DeviceType === "Primary Device" && o.Category === "Upgrade");
                secondaryConnect = items.filter((o) => o.DeviceType === "Secondary Device" && o.Category === "Connect");
                secondaryUpgrade = items.filter((o) => o.DeviceType === "Secondary Device" && o.Category === "Upgrade");

            }
            //format numbers
            function formatNumber(val) {
                const num = Number(val) || 0;
                const fixed = num.toFixed(2);
                return fixed.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            }

            //create device tiles
            function CreateDeviceTiles(devices, targetedtab, sortBy = "priceLow", highlightedDevice = null) {
                // const $carousel = $("#vha-scj-carousel");
                let deviceCareSelect;
                let devicesInsurance;
                let deliverydate1;
                if (currentRLI[0].SrvType === "Upgrade Service")
                    devicesInsurance = primaryUpgrade;
                else
                    devicesInsurance = primaryConnect;
                if (targetedtab === "mobile") {
                    deliverydate1 = `
						  <div class="vha-delivery-div d-flex displaynone">Estimated delivery date <label class="vha-scj-delivery-date">						</label>
						  </div>
						  `;
                }
                else if(targetedtab === "tablet"){
                 deliverydate1 = ``;
                }
                else {
                    deliverydate1 = `
						  <div class="vha-delivery-div d-flex">Estimated delivery date <label class="vha-scj-delivery-date"></label>
						  </div>
						  `;
                }
                if (devicesInsurance.length > 0) {
                    deviceCareSelect = `
						  <select class="vha-scj-devicecare-select vha-scj-dropdown">
							<option value="" selected>None</option>
							${devicesInsurance.map(item => `
							  <option value="${item.Name}" data-price="${item.Price}">
								${item.Name}
							  </option>
							`).join("")}
						  </select>
						`;
                } else {
                    deviceCareSelect = `
							  <select class="vha-scj-devicecare-select vha-scj-dropdown">
								<option value="" selected>None</option>
							  </select>
							`;
                }
                const paymentTerms = ["12", "24", "36"];
                const defaultPaymentTerm = "36";
                let image = "images/custom/default-device-ssj.webp";
                //let image = "images/custom/";
                const $carousel = $(`.carosuel-main[data-id="${targetedtab}"] .vha-scj-carousel`);
                $carousel.empty();
                devices.forEach(device => {
                    let config;

                    switch (sortBy) {
                    case "popular":
                        config = device.popularConfig;
                        break;

                    case "LatestRelease":
                        config = device.latestReleaseConfig;
                        break;

                    case "priceHigh":
                        config = device.highestPriceConfig;
                        break;

                    case "priceLow":
                    default:
                        config = device.lowestPriceConfig;
                        break;
                    }

                    // transform devices
                    //  const config = useHighestPrice ? device.highestPriceConfig : device.lowestPriceConfig;
                    let totalCost;
                    let monthlyPrice;
                    let recommendedColor;
                    let devicetype;
                    let recommendedcapacity;
                    let productCode;
                    if (sortBy === "highlightcard") {
                        totalCost = parseFloat(highlightedDevice?.UI__RRP__Inc__GST || 0);
                        monthlyPrice = (totalCost / parseInt(defaultPaymentTerm)).toFixed(2);
                        recommendedColor = highlightedDevice?.UI__Color;
                        recommendedcapacity = highlightedDevice?.UI__Capacity;
                        productCode = highlightedDevice?.Item__Code;
                    } else {
                        totalCost = parseFloat(config?.price || 0);
                        monthlyPrice = (totalCost / parseInt(defaultPaymentTerm)).toFixed(2);
                        recommendedColor = config?.color;
                        recommendedcapacity = config?.capacity;
                        productCode = config?.productCode;
                        devicetype = config?.devicetype;
                    }
                    //append dropdown values
                    image = VHAAppUtilities.GetDevicePix(device.name, device.colour[0], "Device"); //Marvin: Added to read the image based device name.

                    const storageSelect = `<select class="vha-scj-storage-select">
					   ${device.storage.map((s) => `<option value="${s}" data-storage="${s}" ${s === recommendedcapacity ? "selected" : ""}>${s}</option>`).join("")}
					   </select>`;

                    // Colour dropdown with data-colour
                    const colourSelect = `<select class="vha-scj-colour-select">
						 ${device.colour.map((c) => `<option value="${c}" data-colour="${c}" ${c === recommendedColor ? "selected" : ""}>${c}</option>`).join("")}
					   </select>`;

                    // Payment term dropdown with data-term
                    const paymentSelect = `<select class="vha-scj-payment-tr-select">
						 ${paymentTerms.map((p) => `<option value="${p}" data-term="${p}" ${p === defaultPaymentTerm ? "selected" : ""}>${p}</option>`).join("")}
					   </select>`;

                    /*let image = "";
                    image = "images/custom/mobile_img/" + productCode.replace(/\//g, "_") + ".webp";
                    function checkImageUrl(url, callback) {
                    const img = new Image();
                    img.onload = () => callback(false); // Image loaded successfully
                    img.onerror = () => callback(true); // Image failed to load (404 or other error)
                    img.src = url;
                    }
                    //var cardimgurl = $(card).find('img').attr('src');
                    checkImageUrl(image, (is404) => {
                    if (is404) {
                    console.log('Image URL is 404 or not accessible.');
                    image = "images/custom/mobile_img/noImage.svg";
                    cardwithimage(image);
                    } else {
                    console.log('Image URL is valid.');
                    cardwithimage(image);
                    }

                    });
                    function noImageurl(){
                    //var noimage = 'images/custom/mobile_img/';
                    image = "images/custom/mobile_img/noImage.svg";
                    }



                    function cardwithimage(image){	*/
                    const card = `<div class="vha-scj-card" data-product-id="${productCode}" data-devicetype="${devicetype}">
					   <img src="${image}" alt="${device.name}" class="vha-scj-img" />
					  <hr class="vha-scj-line2">
						 <div class="vha-scj-info">
							   <div class="d-flex justify-content-between">
								 <div class="vha-scj-phone-details">
									  <span class="vha-scj-make">
										<span class="vha-device-name"> ${device.make}</span><br />
										 <strong class="vha-scj-model">${device.name}</strong>
									   </span>
   
									 <div class="vha-scj-stock" style="display: none;">
									   <span class="stock-check-success"></span>
									   <span class="vha-scj-stock-status">
										   ${device.stock ? "In Stock" : "Out of Stock"}
									   </span>
								   </div>
								 </div>
								 <span class="vertical-divider"></span>
								 <div class="vha-scj-price">
									   <p>
									      <span class="vha-from"> From :</span> <br />
										   <strong class="device-monthly-price">$${formatNumber(monthlyPrice)}</strong> per month<br />
										   <strong class="device-total-cost">$${formatNumber(totalCost)}</strong> min. cost over <span class="vha-scj-emi-term">${defaultPaymentTerm}</span>  months
									   </p>                 
								 </div>
							   </div>
							 <div class="d-flex justify-content-between">
								 <label>Storage</label>
								   ${storageSelect}
							 </div>
							 <div class="d-flex justify-content-between">
								 <label>Colour</label>
									${colourSelect}
							 </div>
							 <div class="d-flex justify-content-between">
								 <label>Payment term</label>
								  ${paymentSelect}
							 </div>
							 <hr class="vha-scj-line2" />
							<!-- Device Care Dropdown -->
							<div class="vha-scj-device-care-field d-flex justify-content-between">
								<label>Device care</label>
								${deviceCareSelect}
							</div>
							<hr class="vha-scj-line2" />

							<!-- Delivery Date -->
							` + deliverydate1 + `
							<!-- Check Store Stock Button -->
							<div class="vha-scj-check-stock-field d-flex justify-content-between">
								<label>Store stock</label>
								<button class="vha-scj-check-stock-store">Check store stock</button>
							</div>
							 <button class="vha-scj-select-btn">Select</button>
						 </div>
					 </div>
					 `;
                    $carousel.append(card);
                    //}

                    /* function checkImageUrl(url, callback) {
                    const img = new Image();
                    img.onload = () => callback(false); // Image loaded successfully
                    img.onerror = () => callback(true); // Image failed to load (404 or other error)
                    img.src = url;
                    }
                    var cardimgurl = $(card).find('img').attr('src');
                    checkImageUrl(cardimgurl, (is404) => {
                    if (is404) {
                    console.log('Image URL is 404 or not accessible.');
                    noImageurl();
                    } else {
                    console.log('Image URL is valid.');
                    }
                    function noImageurl(){
                    var noimage = 'images/custom/mobile_img/';
                    $(card).find('img').attr("src",noimage+"noImage.svg");
                    }

                    });*/
                });

                if (targetedtab === 'mobile') {
                    //MobilecurrentIndex = 0;
                    //updateCarousel(targetedtab,MobilecurrentIndex);
                    const $carouselMain = $(`.carosuel-main[data-id="${targetedtab}"]`);
                    if (devices.length === 0) {
                        $carouselMain.find('.vha-scj-no-devices-box').removeClass('displaynone');
                    } else {
                        $carouselMain.find('.vha-scj-no-devices-box').addClass('displaynone');
                    }
                }
                if (targetedtab === 'tablet') {
                    // TabletcurrentIndex = 0;
                    // updateCarousel(targetedtab,TabletcurrentIndex);
                    const $carouselMain = $(`.carosuel-main[data-id="${targetedtab}"]`);
                    if (devices.length === 0) {
                        $carouselMain.find('.vha-scj-no-devices-box').removeClass('displaynone');
                    } else {
                        $carouselMain.find('.vha-scj-no-devices-box').addClass('displaynone');
                    }
                }
                if (sortBy === "highlightcard") {
                    const $carouselMain = $(`.carosuel-main[data-id="${targetedtab}"]`);
                    const $card = $carouselMain.find(`.vha-scj-card[data-product-id="${highlightedDevice?.Item__Code}"]`);
                    if ($card.length) {
                        $carouselMain.find('.vha-scj-card').removeClass('selected-card');
                        $carouselMain.find('.vha-scj-select-btn').removeClass('selected-card-btn').text('Select');
                        $card.addClass('selected-card');
                        $card.find('.vha-scj-select-btn').addClass('selected-card-btn').text('Selected');
                    }
                }

                //call to show stock status :Hari
                // let visibleMobileCodes = getVisibleProductCodes();
                // callStockCheckWorkflow(visibleMobileCodes);

            }

            //sort devices
            /*   function SortDevices(sortby) {
            switch (sortby) {
            case 'popular': {
            let sortMessage = "Sorting by Most Popular";
            console.log(sortMessage);
            break;
            }

            case 'LatestRelease': {
            let sortMessage = "Sorting by Latest Release";
            console.log(sortMessage);
            break;
            }

            case 'priceHigh': {
            const sortedByPriceHigh = [...filteredDevices].sort((a, b) => b.rrpMax - a.rrpMax);
            //CreateDeviceTiles(sortedByPriceHigh,"mobile",sortby);
            break;
            }

            case 'priceLow': {
            const sortedByPriceLow = [...filteredDevices].sort((a, b) => a.rrpMin - b.rrpMin);
            //CreateDeviceTiles(sortedByPriceLow,"mobile",sortby);
            break;
            }

            default: {
            let sortMessage = "Unknown sorting option selected";
            console.log(sortMessage);
            }
            }

            }
             */
            function SortDevices(sortby) {

                const sortStrategies = {
                    mobile: {
                        priceHigh: (a, b) => b.rrpMax - a.rrpMax,
                        priceLow: (a, b) => a.rrpMin - b.rrpMin
                    },
                    tablet: {
                        priceHigh: (a, b) => b.rrpMax - a.rrpMax,
                        priceLow: (a, b) => a.rrpMin - b.rrpMin
                    },
                    accessory: {
                        priceHigh: (a, b) => b.propArray.RRP - a.propArray.RRP,
                        priceLow: (a, b) => a.propArray.RRP - b.propArray.RRP
                    },
                    fixedModem: {
                        priceHigh: (a, b) => b.propArray.sRRPInGST - a.propArray.sRRPInGST,
                        priceLow: (a, b) => a.propArray.sRRPExGST - b.propArray.sRRPExGST
                    },
                    Wearble: {
                        priceHigh: (a, b) => b.rrpMax - a.rrpMax,
                        priceLow: (a, b) => a.rrpMin - b.rrpMin
                    }
                };

                const dataSources = {
                    mobile: filteredDevices,
                    tablet: filteredTablets,
                    accessory: filteredAccessories,
                    fixedModem: filteredmodems,
                    Wearble: filteredWearables
                };

                const renderFunctions = {
                    mobile: (data) => updateCarousel(ActiveTab, MobilecurrentIndex, sortby),
                    tablet: (data) => updateCarousel(ActiveTab, TabletcurrentIndex, sortby),
                    accessory: (data) => updateCarousel(ActiveTab, AccessorycurrentIndex),
                    fixedModem: (data) => updateCarousel(ActiveTab, FixedmodemIndex, sortby),
                    Wearble: (data) => updateCarousel(ActiveTab, WearblecurrentIndex, sortby)
                };

                const sortFn = sortStrategies[ActiveTab]?.[sortby];
                const data = dataSources[ActiveTab];
                const render = renderFunctions[ActiveTab];

                if (sortFn && data && render) {
                    const sortedData = [...data].sort(sortFn);
                    if (ActiveTab === 'mobile') {
                        filteredDevices = sortedData;
                        MobilecurrentIndex = 0;
                    } else if (ActiveTab === 'tablet') {
                        filteredTablets = sortedData;
                        TabletcurrentIndex = 0;
                    } else if (ActiveTab === 'accessory') {
                        filteredAccessories = sortedData;
                        AccessorycurrentIndex = 0;
                    } else if (ActiveTab === 'Wearble') {
                        filteredWearables = sortedData;
                        WearblecurrentIndex = 0;
                    } else if (ActiveTab === 'fixedModem') {
                        filteredmodems = sortedData;
                        FixedmodemIndex = 0;
                    }
                    render(sortedData);
                } else {
                    console.log("Unknown sorting option or tab selected");
                }
            }
            //dhana changes for plans
            function displayPlans(input, device) {
                if (input != undefined) {
                    selectedPlans = [];
                    filterPlans = [...input];

                    const $container = $(`.availableplansheadingcontainer1[data-device="${device}"] .plancontainer`);
                    if (propositionInitialized === "N") {
                        populatePropositionDropdown(filterPlans, device);
                        propositionInitialized = "Y";
                    }
                    renderAllPlans(device);
                    currPage = 0;
                    showPage(currPage, device);
					/* YASH code start : to hide proposition when no plans are available for tablets 09 Jan 26*/
					/* added for DFA */
					setTimeout(function () {
 
						var $panel = $(`.availableplansheadingcontainer1[data-device="${device}"]`);
						var count = $panel.find('.availableplansdetailContainers').length;
 
						if (count === 0) {
 
							$panel.find('#Selectbypropositionmenu')
								  .closest('.Selectbyproposition')
								  .addClass('displaynone');
 
							$panel.children('div')
								  .not('.vha-availableplansheadingcontainer')
								  .addClass('displaynone');
 
							if ($panel.find('.noPlans').length === 0) {
								$panel.find('.vha-availableplansheadingcontainer')
									  .after('<div class="noPlans">No plans available.</div>');
							}
 
							// FIX: ensure message is visible
							$panel.find('.noPlans').removeClass('displaynone');
						}
 
					}, 0);
					/* YASH code end */
                }
            }

            function displayPlansProductCode(productCode, device) {
                // $(".plancontainer").empty();
                const $container = $(`.availableplansheadingcontainer1[data-device="${device}"] .plancontainer`);
                $container.empty();
                var ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                var Inputs = SiebelApp.S_App.NewPropertySet();
                 Inputs.SetProperty("ProcessName", "VHA DFA Product Info Process");
					  let planfiltertype; //dhana
					  if (vVHANewOrg == "TPG" || vVHANewOrg == "iiNet")
							 Inputs.SetProperty("Type", "Connect sim only");
						else
						{							
							  if(currentRLI[0].SrvType === "Upgrade Service"){
						   Inputs.SetProperty("Type", "Upgrade");
						  
					   }
					   else	{				
							 Inputs.SetProperty("Type", "Connect with device");
							 
					   }
					    if(currentRLI[0].SrvType === "Upgrade Service"){
						  
						   planfiltertype =  ["Upgrade RRP on Installment", "Upgrade to New plan", "RPC"];
					   }
					   else	{				
							 
							 planfiltertype =["Connect with device"];
					   }
						}
					   Inputs.SetProperty("SrcType", "Product_Code"); 
					   Inputs.SetProperty("SrcVal", productCode);
					   Inputs.SetProperty("OrgName", SiebelApp.S_App.GetProfileAttr("VHANewOrg"));
					   var Output = ser.InvokeMethod("RunProcess", Inputs);
                //var plans = Output.GetChild(0).GetChild(0).GetChild(0).childArray;
                //var result = Output.GetChild(0).GetChild(0).GetChild(0).childArray;
                if (Output) {
                    var result = Output.childArray[0].childArray[0].childArray[0].childArray.filter(obj => planfiltertype.includes(obj.propArray.Type));

                    let planType;
                    if (device === "mobile") {
                        planType = "Voice";
                    }
                    if (device === "tablet") {
                        planType = "MBB";
                    }
                    var plans = result.filter((obj) => obj.propArray.Plan_Type === planType);
                    if (plans.length === 0) {
                        // alert("No plans matching for selected device.");
                        $(`.availableplansheadingcontainer1[data-device="${device}"] .current-plan-warning-box`).removeClass("displaynone");
                        // $(`.availableplansheadingcontainer1[data-device="${device}"] .current-plan-warning-box .warning-icon`).addClass("displaynone");
                        $(`.availableplansheadingcontainer1[data-device="${device}"] .current-plan-warning-box .warning-text`).text("No plans matching for selected device.");
                        return false;
                    }
                    $(`.availableplansheadingcontainer1[data-device="${device}"] .current-plan-warning-box`).addClass("displaynone");
                }
                // filtering productCode
                if (productCode != null && productCode != "") {
                    filterPlans = [...plans];
                    filterDevicePlans = [...plans];
                }
                populatePropositionDropdown(filterPlans, device);
                renderAllPlans(device);
                currPage = 0;
                showPage(currPage, device);
            }

            function displayPlansPlanCode(planCode, device) {
                // $(".plancontainer").empty();
                const $container = $(`.availableplansheadingcontainer1[data-device="${device}"] .plancontainer`);
                $container.empty();
                if (planCode != null && planCode != "") {
                    filterPlans = filterPlans.filter(plan => plan.Plan_Code === planCode);
                }
                renderAllPlans(device);
                currPage = 0;
                showPage(currPage, device);
            }

            function populatePropositionDropdown(objj, device) {
                //let uniqueProps = [...new Set(objj.map(plan => plan.propArray.Proposition_Name))];
                propositionInitialized = "N";

                let key = device !== "fixedplans" ? "Proposition_Name" : "sPropoName";
                let uniqueProps = [...new Set(objj.map(plan => plan.propArray[key]).filter(prop => prop && prop.trim() !== ""))];
                const $dropdown = $(`.availableplansheadingcontainer1[data-device="${device}"] #Selectbypropositionmenu`);
                $dropdown.empty().append(`<option value="" >Select</option>`);
                uniqueProps.forEach(
                    prop => {
                    $dropdown.append(`<option value="${prop}"> ${prop} </option>`);
                });
            }

            function filterByProposition(proposition, device) {
                if (device === "mobile") {
                    displayPlans(jsonplans, device);
                }
                if (device === "tablet") {
                    displayPlans(jsonTabletMbbPlans, device);
                }
                if (device === "fixedplans") {
                    displayPlans(jsonFixedPlans, device);
                }
                const baseArray = Array.isArray(filterPlans) && filterPlans.length ? filterPlans : (Array.isArray(plans) ? plans : []);
                if (proposition) {
                    let key = device !== "fixedplans" ? "Proposition_Name" : "sPropoName";
                    filterPlans = baseArray.filter(plan => plan.propArray[key] === proposition);
                } else {
                    filterPlans = [...baseArray];
                }
                currPage = 0;
                renderAllPlans(device);
                showPage(currPage, device);
            }

            function renderAllPlans(device) {
                const $container = $(`.availableplansheadingcontainer1[data-device="${device}"] .plancontainer`);
                $container.empty();
                filterPlans.forEach((plan) => {
                    let dataEntitlement = "";
                    let dataNumberPart = "";
                    let dataTextPart = "";
                    let planCode = "";
                    let PlanPriceIncGst = "";
                    let PlanName = "";
                    let downloadSpeed = "";
                    let uploadSpeed = "";

                    if (device === "mobile" || device === "tablet") {
						    planCode = plan?.propArray?.Plan_Code;
						    PlanPriceIncGst = plan?.propArray?.Plan_Price_Inc_Gst;
						    PlanName = plan?.propArray?.Plan_Name;
						    dataEntitlement = plan?.propArray?.Data_Entitlement || "";
						} else if (device === "fixedplans") {
						    planCode = plan?.propArray?.sPlanCode;
						    PlanPriceIncGst = plan?.propArray?.sPlnPriceInGST;
						    PlanName = plan?.propArray?.sPlanName;
						    downloadSpeed = plan?.propArray?.sDwldSpeed || "0Mbps";
						    uploadSpeed = plan?.propArray?.sUpdSpeed || "0Mbps";
						    dataEntitlement = plan?.propArray?.sData_Entlemnt || ""; 
						}
						
						// Normalize entitlement
						if (dataEntitlement && dataEntitlement.trim() !== "") {
						    // Extract numeric and text parts
						    const matchNumber = dataEntitlement.match(/\d+/);
						    const matchText = dataEntitlement.match(/[a-zA-Z]+/);
						
						    dataNumberPart = matchNumber ? matchNumber[0] : "00";
						    dataTextPart = matchText ? matchText[0] : "GB";
						} else {
						    // if entitlement missing
						    dataNumberPart = "00";
						    dataTextPart = "GB";
						}
                    const html = `<div data-plan-code="${planCode}" class="availableplansdetailContainers">
										   <div class="section1">
											   <div class="part1 planverticaldivider">
												   <div class="value1 Heading-H1-strong"><span id="datavalue">${dataNumberPart}</span></span><span id="data" class="ParagraphBody2Strong">${dataTextPart}</span></div>
											   </div>
											   <div class="part2">
												   <div class="pricedetails">
													   <!-- <div class="value1 strikethrough strikethroughpart2"><span>$</span><span id="permonthvalue">${plan.propArray.PerMonth_Value}</span></div> --!>
													   <div class="value1 Heading-H1-strong"><span id="permonthoffervalue" class="ParagraphBody2Strong">$</span><span id="data" class="Heading-H1-strong">${formatNumber(PlanPriceIncGst)}</span></div>
													   <div class="ParagraphBody2">per month</div>
												   </div>
											   </div>
										   </div>
										   <div class="plandetails">
											   <div class="heading5 plannameclass" id="palanname">${PlanName}</div>
										   </div>
										   <div class="plandetailsitemsmain">
											   <div class="plandetailsitems">
												            <!-- Typical evening speeds block (only for fixedplans) -->
												            <div class="plandetailsitemsrow typicalspeed">
												              <div class="value ParagraphBody2">Typical evening speeds (7pm-11pm)</div>
												            </div>
												            <div class="plandetailsitemsrow download">
												              <!--<div><img src="images/custom/vha-scj-Success_24_24.svg" /></div> -->
												              <div class="ParagraphBody2Strong">Download</div>
												              <div class="value ParagraphBody2">${downloadSpeed}</div>
												            </div>
												            <div class="plandetailsitemsrow upload">
												             <!-- <div><img src="images/custom/vha-scj-Success_24_24.svg" /></div> -->
												              <div class="ParagraphBody2Strong">Upload</div>
												              <div class="value ParagraphBody2">${uploadSpeed}</div>
												            </div>

												   <div class="plandetailsitemsrow">
													   <div class="tick-16"><img src="images/custom/vha-scj-Success_24_24.svg" /></div> 
													   <!--<div><img src="tick.webp"/></div>-->
													   <div class="ParagraphBody2Strong">Contract type</div>
													   <div id="nationalcalls " class="value ParagraphBody2">${plan.propArray.Contract_Type}</div>
												   </div>
												   <div class="plandetailsitemsrow national-calls">
													   <div class="tick-16"><img src="images/custom/vha-scj-Success_24_24.svg" /></div> 
													   <!--<div><img src="tick.webp"/></div>-->
													   <div class="ParagraphBody2Strong">National calls</div>
													   <div id="nationalcalls " class="value ParagraphBody2">${plan.propArray.National_Call}</div>
												   </div>
												   <div class="plandetailsitemsrow national-sms">
													   <div class="tick-16"><img src="images/custom/vha-scj-Success_24_24.svg" /></div> 
													   <!--<div><img src="tick.webp"/></div>-->
													   <div class="ParagraphBody2Strong">National SMS</div>
													   <div id="nationalsm" class="value ParagraphBody2">${plan.propArray.National_SMS}</div>
												   </div>
												   <div class="plandetailsitemsrow idd-zone1">
													   <div class="tick-16"><img src="images/custom/vha-scj-Success_24_24.svg" /></div> 
													   <!--<div><img src="tick.webp"/></div>-->
													   <div class="ParagraphBody2Strong">IDD Zone 1</div>
													   <div id="idzone1" class="value ParagraphBody2">${plan.propArray.IDD_Zone_1}</div>
												   </div>
												   <div class="plandetailsitemsrow idd-zone2">
													 <div class="tick-16"><img src="images/custom/vha-scj-Success_24_24.svg" /></div> 
													   <!--<div><img src="tick.webp"/></div>-->
													   <div class="ParagraphBody2Strong">IDD Zone 2</div>
													   <div id="idzone2" class="value ParagraphBody2">${plan.propArray.IDD_Zone_2}</div>
												   </div>

											   </div>
											   <div class ="mbPlanCounter displaynone">
												    <button class = "btn minus">-</button>
												    <input type="text" id="count" class="planCount" value = "1" readonly>
												    <button class = "btn plus">+</button>
											   </div>
											   <div class="SelectbuttonContainer">
												   <button data-plan-code="${plan.propArray.Plan_Code}" class="vha-scj-select-plan ParagraphBody1">Select</button>
											   </div>
											   <!--<div class="criticalinfoSummary">
												   <div><a id="criticalinfolink" href="nolink" class="Paragraph-Body2-Underline">Critical Information Summary</a></div>
												   <div><a id="rateandcharges" href="nolink" class="Paragraph-Body2-Underline">Rates and Charges</a></div>
											   </div>-->
											   <div class="End"></div>
											   </div>`;
                    $container.append(html);
                });

                //  Hide rows if device is NOT voice
                if (device !== 'mobile') {
                    $container.find('.national-calls, .national-sms, .idd-zone1, .idd-zone2').hide();
                }

                // HIde rows for fixed
                if (device === 'fixedplans') {
                    // Show ONLY typicalspeed + download + upload
                    $container.find('.plandetailsitemsrow').not('.typicalspeed, .download, .upload').hide();

                    // Make sure the speeds rows are visible
                    $container.find('.typicalspeed, .download, .upload').show();
                } else {
                    $container.find('.typicalspeed, .download, .upload').hide();
                }
                totalItems = filterPlans.length;
                totalPages = Math.ceil(totalItems / itemsPerPage);
            }

            function showPage(page, device) {

                const $container = $(`.availableplansheadingcontainer1[data-device="${device}"] .plancontainer`);
                const $plans = $container.find(".availableplansdetailContainers");

                const start = page * itemsPerPage;
                const end = Math.min(start + itemsPerPage, totalItems);

                currPage = page;
                // Show Pagination Info
                const displayStart = start + 1;
                const displayEnd = end;
                $(`.availableplansheadingcontainer1[data-device="${device}"] .pagination-info`).text(`${displayStart} - ${displayEnd} of ${totalItems} items`);

                $plans.hide();
                $plans.slice(start, end).show();

                //Disable buttons
                /*$(".carousel-nav-prev").prop("disabled", page === 0);
                $(".carousel-nav-next").prop("disabled", page >= totalPages - 1);*/
                $(`.availableplansheadingcontainer1[data-device="${device}"] .carousel-nav-prev`).prop("disabled", page === 0);
                $(`.availableplansheadingcontainer1[data-device="${device}"] .carousel-nav-next`).prop("disabled", page >= totalPages - 1);
            }

            function checkQliNum() {
                if (sProdConId !== sQuoteId) //Jeeten: 17-dec Added to skip from Prod Config
                { //reset cuurentrli
                    for (let i = 0; i < currentRLI.length; i++) {
                        let rli = currentRLI[i];
                        rli.Id = `QLI-${Math.floor(1000 + Math.random() * 9000)}`;
                    }
                }

            }

            function canAddMorePlans() {
                let existingServicesCount = scJson.QuoteHeader.ExistingCustDtls.ActiveServices;
                let newServicesCount = scJson.QuoteHeader.RootItem.length;
                return (existingServicesCount + newServicesCount + selectedPlans.length) < 10;
            }

            //dhana: plans data
            function createPlanObj(src) {
                const isFixed = !!(src?.sPlanCode || src?.sPropoName); // detect fixed schema
                return {
                    Type: "Plan",
                    Action: "Add",
                    Name: isFixed ? src.sPlanName : src.Plan_Name,
                    Code: isFixed ? src.sPlanCode : src.Plan_Code,
                    ProdIntegrationId: isFixed ? (src.sProdCode || "") : src.Product_Code,
                    Price: isFixed
                     ? (src.sPlnPriceInGST ?? src.sPlnPriceExGST ?? "")
                     : src.Plan_Price_Inc_Gst,
                    PaymentTerm: isFixed
                     ? (src.sContType || src.sContract || "")
                     : src.Contract_Type,
                    VoucherAmount: isFixed ? (src.sVouAmt || "") : src.Voucher_Amount,
                    PlanJourneyType: isFixed
                     ? (src.sPlanType || src.sType || "")
                     : src.Type,
                    Tab: isFixed ? "FixedTab" : "MobileTab",
                    Descr: "",
                };
            }

            function resetPlansTiles() {
                checkQliNum();

                //reset proposition dropdown val
                $(`.availableplansheadingcontainer1[data-device="mobile"] #Selectbypropositionmenu`)[0].selectedIndex = 0;
                $(`.availableplansheadingcontainer1[data-device="tablet"] #Selectbypropositionmenu`)[0].selectedIndex = 0;
                $(`.availableplansheadingcontainer1[data-device="fixedplans"] #Selectbypropositionmenu`)[0].selectedIndex = 0;
                //hide show current plan toggle
                $(`.availableplansheadingcontainer1 .current-plan`).addClass("displaynone");
                $(`.availableplansheadingcontainer1 .availableplans .current-plancontainer`).addClass("displaynone");

                //clear maintab validation
                $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).addClass("displaynone");

                //clear validation in header and reset styles -dhana
                $('#vha-ssj-warning').addClass("displaynone"); //dhana
                $('#compat-warning').addClass("displaynone");
                resetWarningThemeToDefault(); //dhana


                // reset mobilePlans
                const $mobilecontainer = $(`.availableplansheadingcontainer1[data-device="mobile"] .plancontainer`);
                $mobilecontainer.empty();
                displayPlans(jsonplans, "mobile");
                $(`.availableplansheadingcontainer1[data-device="mobile"] .current-plan-warning-box`).addClass("displaynone");
                // $(`.availableplansheadingcontainer1[data-device="mobile"] .current-plan-warning-box .warning-icon`).removeClass("displaynone");

                //reset TabletsPlans
                const $tabletmbbcontainer = $(`.availableplansheadingcontainer1[data-device="tablet"] .plancontainer`);
                $tabletmbbcontainer.empty();
                displayPlans(jsonTabletMbbPlans, "tablet");
                $(`.availableplansheadingcontainer1[data-device="tablet"] .current-plan-warning-box`).addClass("displaynone");
                //$(`.availableplansheadingcontainer1[data-device="tablet"] .current-plan-warning-box .warning-icon`).removeClass("displaynone");

                //reset fixedPlans
                const $fixedplancontainer = $(`.availableplansheadingcontainer1[data-device="fixedplans"] .plancontainer`);
                $fixedplancontainer.empty();
                displayPlans(jsonFixedPlans, "fixedplans");
                $(`.availableplansheadingcontainer1[data-device="fixedplans"] .current-plan-warning-box`).addClass("displaynone");

                //hide show current plan toggle
                $(`.availableplansheadingcontainer1 .current-plan`).addClass("displaynone");
                $(`.availableplansheadingcontainer1 .current-plan .show-current-plan-toggle`).prop("checked", false);
                $(`.availableplansheadingcontainer1 .availableplans .current-plancontainer`).addClass("displaynone");

            }

            function formatDateRange(start, end) {
                const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                const format = d => {
                    let [month, day, year] = d.split("/");
                    return `${day} ${months[+month - 1]} ${year}`;
                };
                return `${format(start)} - ${format(end)}`;
            }

            function cartValidations() {
                // if ($(".cart-container").length > 10) {
                //     alert("Adding more than 10 services into a quote is not allowed.");
                // }
                let errMsg;
                /*if (currentRLI[0].DeviceItem.length === 0 && currentRLI[0].TabletItem.length === 0 && currentRLI[0].PlanItem.Name === undefined && currentRLI[0].FixedmodemItem.length === 0 && currentRLI[0].FixedPlanItem === undefined) {
                $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).removeClass("displaynone");
                errMsg = $(`.vha-scj-tabs-cont-main .current-plan-warning-box .warning-text`).text("You must select a plan before you can select an accessory.");
                return errMsg;
                }*/
                if (CurrentTab === "Accessory") {
                    CurrentTab = "";
                    if (currentRLI[0].DeviceItem.length === 0 && currentRLI[0].TabletItem.length === 0 && currentRLI[0].PlanItem.Name === undefined && currentRLI[0].FixedmodemItem.length === 0 && currentRLI[0].FixedPlanItem.Name === undefined) {
                        $(`.vha-scj-accessory-tab .accessory_popup`).removeClass("displaynone");
                        $(`.vha-scj-accessory-tab .accessory_popup .warning-text`).text("You must select a plan before you can select an accessory.");
                    }
                }
                if (CurrentTab === "wearable") {
                    CurrentTab = "";
                    if (currentRLI[0].DeviceItem.length === 0 && currentRLI[0].TabletItem.length === 0 && currentRLI[0].PlanItem.Name === undefined && currentRLI[0].FixedmodemItem.length === 0 && currentRLI[0].FixedPlanItem.Name === undefined) {
                        $(`.vha-scj-wearbles-tab .wearable_popup`).removeClass("displaynone");
                        $(`.vha-scj-wearbles-tab .wearable_popup .warning-text`).text("You must select a plan before you can select a wearable.");
                    }
                }
                if ((currentRLI[0].DeviceItem.length > 0 || currentRLI[0].TabletItem.length > 0) && currentRLI[0].PlanItem.Name === undefined) {
                    $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).removeClass("displaynone");
                    errMsg = $(`.vha-scj-tabs-cont-main .current-plan-warning-box .warning-text`).text("Please select plan.");
                    return errMsg;
                }
                $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).addClass("displaynone");
            }

            function validationMsgs(status, exstcustmsisdn) {
                //dhana
                let mobileCost = 0;
                let tabletCost = 0;
                let accessoryCost = 0;
                let wearableCost = 0;
                let modemcost = 0; //fixed
                let totalCostOfDevices = 0;
                let wearables = [];
                let updRes;
                let errMsg;
                let accessoriesTerm = document.querySelector('.vha-accessory-pay-term.vha-scj-dropdown').value;
                //Clear errors: Jeet
                $(`.vha-scj-tabs-cont-main .validation-warning-box`).addClass("displaynone");
                //Visa Expiry Check
                var validAcc = SiebelApp.S_App.GetService("VF BS Process Manager");
                var validationIn = SiebelApp.S_App.NewPropertySet();
                var validationOut = SiebelApp.S_App.NewPropertySet();
                validationIn.SetProperty("Service Name", "VHA Store Pickup Reservation Service");
                validationIn.SetProperty("CustId", SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Account Id"));
                if (currentRLI[0].DeviceItem?.length > 0) {
                    validationIn.SetProperty("MobileTerm", currentRLI[0].DeviceItem[0].DeviceTerm);
                    mobileCost = parseFloat(currentRLI[0].DeviceItem[0].UI__RRP__Inc__GST) || 0;
                }
                if (currentRLI[0].TabletItem?.length > 0) {
                    validationIn.SetProperty("TabletTerm", currentRLI[0].TabletItem[0].DeviceTerm);
                    tabletCost = parseFloat(currentRLI[0].TabletItem[0].UI__RRP__Inc__GST) || 0;
                }
                validationIn.SetProperty("PlanTerm", currentRLI[0].PlanItem.PaymentTerm);
                if (currentRLI[0].SecondaryItem?.length > 0) {
                    // wearables = currentRLI[0].SecondaryItem.map((obj) => obj["Term"]);
                    wearables = currentRLI[0].SecondaryItem.map((obj) => Number(obj["Term"]));
                    validationIn.SetProperty("WearablesTerm", wearables);
                    wearableCost = parseFloat((currentRLI[0]?.SecondaryItem || []).map((a) => +a.RRP__Inc__GST || 0).reduce((a, b) => a + b, 0)) || 0;
                }
                if (currentRLI[0].AccItem?.length > 0) {
                    validationIn.SetProperty("AccessoriesTerm", accessoriesTerm);
                    accessoryCost = parseFloat((currentRLI[0]?.AccItem || []).map((a) => +a.Accessory__RRP__Inc__GST || 0).reduce((a, b) => a + b, 0)) || 0;
                }
                //fixed checks
                if (currentRLI[0].FixedmodemItem?.length > 0) {
                    modemcost = parseFloat(currentRLI[0].FixedmodemItem[0].RRP__Inc__GST) || 0;
                }
                if (status === "addToCart") {
                    validationIn.SetProperty("TransactionType", "Connect");
                    validationIn.SetProperty("MSISDN", " ");
                }
                if (status === "updateCart") {
                    validationIn.SetProperty("TransactionType", "UPGRADE");
                    validationIn.SetProperty("MSISDN", exstcustmsisdn);
                }
                validationIn.SetProperty("Method Name", "SSJGetVisaExpiryDate");
                validationOut = validAcc.InvokeMethod("Run Process", validationIn);
                //let errMsg = validationOut.childArray[0].propArray["Error Message"];
                if (validationOut) {
                    errMsg = validationOut.childArray[0].propArray["Error Message"]?.split(";")[0].trim();
                }
                if (errMsg) {
                    $(`.vha-scj-tabs-cont-main .validation-warning-box`).removeClass("displaynone");
                    $(`.vha-scj-tabs-cont-main .validation-warning-box .warning-text`).text(`${errMsg}`);
                    return false;
                }

                //Equipment limit check
                totalCostOfDevices = mobileCost + tabletCost + accessoryCost + wearableCost + modemcost;
                // totalCostOfDevices = 16000;
                totalCostOfDevices = parseFloat(totalCostOfDevices).toFixed(2);
                if (totalCostOfDevices > updEquipmentLimitCheck) {
                    updRes = (updEquipmentLimitCheck < 0) ? 0 : parseFloat(updEquipmentLimitCheck).toFixed(2);
                    prepaymentAmount = parseFloat(totalCostOfDevices - updRes).toFixed(2);
                    let value = ((parseFloat(remainingEquipmentLimitCheck)) - (updRes)) + parseFloat(totalCostOfDevices);
                    $(`.vha-scj-tabs-cont-main .validation-warning-box`).removeClass("displaynone");
                    $(`.vha-scj-tabs-cont-main .validation-warning-box .warning-text`).text(
`The Total Contract Amount Value $${remainingEquipmentLimitCheck} exceeds equipment limit: $${value} by $${prepaymentAmount}. Kindly add device/accessory plan within the approved limit or Check for prepayment option if available.`);
                }

                //Apple Voucher Amount Check
                let planVoucherAmount = parseFloat(currentRLI[0].PlanItem.VoucherAmount) || parseFloat(currentRLI[0].FixedPlanItem.VoucherAmount) || 0;
                let diffAmountVoucherEquipment = planVoucherAmount - remainingEquipmentLimitCheck;
                diffAmountVoucherEquipment = parseFloat(diffAmountVoucherEquipment).toFixed(2);
                if (diffAmountVoucherEquipment > remainingEquipmentLimitCheck) {
                    $(`.vha-scj-tabs-cont-main .validation-warning-box`).removeClass("displaynone");
                    $(`.vha-scj-tabs-cont-main .validation-warning-box .warning-text`).text(
`VFErrorCode#99108 The Total Contract/Voucher Amount value (${planVoucherAmount}) exceeds equipment limit : (${diffAmountVoucherEquipment}) by (${remainingEquipmentLimitCheck}). Kindly add device/Accessory/Voucher plan within the approved limit (or) Check for Prepayment Option If available.(SBL-EXL-00151)`);
                    return false;
                }
            }

            function updatedEquipmentLimitCheck(status, updatecartdata) {
                let updatedRemainingEquipmentLimitCheck = 0;
                let sPayoutAmount = 0.00;
                if (status === "addToCart" || status === "removeService" || status === "removeNewServices") {
                    let newServicesHeader = scJson.QuoteHeader.RootItem?.[0];
                    if (scJson.QuoteHeader.RootItem?.length > 0) {
                        let newServicesMobileCost = 0;
                        let newServicesTabletCost = 0;
                        let newServicesWearableCost = 0;
                        let newServicesAccessoryCost = 0;
                        if (newServicesHeader.DeviceItem.length > 0) {
                            newServicesMobileCost = parseFloat(newServicesHeader.DeviceItem[0].UI__RRP__Inc__GST) || 0;
                        }
                        if (newServicesHeader.TabletItem.length > 0) {
                            newServicesTabletCost = parseFloat(newServicesHeader.TabletItem[0].UI__RRP__Inc__GST) || 0;
                        }
                        if (newServicesHeader.SecondaryItem.length > 0) {
                            newServicesWearableCost = parseFloat((newServicesHeader?.SecondaryItem || []).map((a) => +a.RRP__Inc__GST || 0).reduce((a, b) => a + b, 0)) || 0;
                        }
                        if (newServicesHeader.AccItem.length > 0) {
                            newServicesAccessoryCost = parseFloat((newServicesHeader?.AccItem || []).map((a) => +a.Accessory__RRP__Inc__GST || 0).reduce((a, b) => a + b, 0)) || 0;
                        }
                        let totalNewServices = newServicesMobileCost + newServicesTabletCost + newServicesWearableCost + newServicesAccessoryCost;
                        //console.log(newServicesMobileCost + newServicesTabletCost, newServicesWearableCost, newServicesAccessoryCost, totalNewServices);
                        updatedRemainingEquipmentLimitCheck = parseFloat(updEquipmentLimitCheck - totalNewServices) || 0;
                        //updatedRemainingEquipmentLimitCheck = (updatedRemainingEquipmentLimitCheck < 0) ? 0: updatedRemainingEquipmentLimitCheck;
                    }
                }
                if (status === "updateCart" || status === "extstRemoveAllChanges") {
                    //let exstServicesHeader = scJson.QuoteHeader.update?.[0];
                    if (updatecartdata) {
                        let exstServicesMobileCost = 0;
                        let exstServicesTabletCost = 0;
                        let exstServicesWearableCost = 0;
                        let exstServicesAccessoryCost = 0;
                        if (updatecartdata.PayoutDevice.length > 0) {
                            sPayoutAmount = parseFloat((updatecartdata?.PayoutDevice || []).map((a) => +a.payoutAmt || 0).reduce((a, b) => a + b, 0)) || 0;
                        }
                        if (updatecartdata.DeviceItem.length > 0) {
                            // exstServicesMobileCost = parseFloat(updatecartdata.DeviceItem[0].UI__RRP__Inc__GST) || 0;
                            exstServicesMobileCost = parseFloat(String(updatecartdata.DeviceItem[0].Monthly__Repayment).replace(/[^0-9.\-]+/g, '')) || 0;
                        }
                        if (updatecartdata.TabletItem.length > 0) {
                            // exstServicesTabletCost = parseFloat(updatecartdata.TabletItem[0].UI__RRP__Inc__GST) || 0;
                            exstServicesTabletCost = parseFloat(String(updatecartdata.TabletItem[0].Monthly__Repayment).replace(/[^0-9.\-]+/g, '')) || 0;
                        }
                        if (updatecartdata.SecondaryItem.length > 0) {
                            exstServicesWearableCost = parseFloat((updatecartdata?.SecondaryItem || []).map((a) => +a.RRP__Inc__GST || 0).reduce((a, b) => a + b, 0)) || 0;
                        }
                        if (updatecartdata.AccItem.length > 0) {
                            exstServicesAccessoryCost = parseFloat((updatecartdata?.AccItem || []).map((a) => +a.Accessory__RRP__Inc__GST || 0).reduce((a, b) => a + b, 0)) || 0;
                        }
                        let totalExstServices = exstServicesMobileCost + exstServicesTabletCost + exstServicesWearableCost + exstServicesAccessoryCost;
                        //console.log(exstServicesMobileCost, exstServicesTabletCost, exstServicesWearableCost, exstServicesAccessoryCost, totalExstServices);
                        //Jeeten: 15-dec
                        if (status === "extstRemoveAllChanges") {
                            updatedRemainingEquipmentLimitCheck = parseFloat(updEquipmentLimitCheck + totalExstServices) || 0;
                            if (sPayoutAmount > 0) {
                                updatedRemainingEquipmentLimitCheck = updatedRemainingEquipmentLimitCheck - sPayoutAmount;
                            }
                            totalPayOutAmount -= sPayoutAmount;
                        } else {
                            updatedRemainingEquipmentLimitCheck = parseFloat(updEquipmentLimitCheck - totalExstServices) || 0;
                            if (sPayoutAmount > 0) {
                                updatedRemainingEquipmentLimitCheck = updatedRemainingEquipmentLimitCheck + sPayoutAmount;
                            }
                            totalPayOutAmount += sPayoutAmount;
                        }
                        //updatedRemainingEquipmentLimitCheck = (updatedRemainingEquipmentLimitCheck < 0) ? 0: updatedRemainingEquipmentLimitCheck;
                    }
                }
                return updatedRemainingEquipmentLimitCheck;
            }

            function errMsgs() {
                //dhana : add to cart & update cart error - overdue account
                if (SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Billing Account Status") === "Overdue") {
                    $(`#vha-ssj-error`).removeClass('displaynone');
                    $(`#vha-ssj-error`).html(`<div class="header-error-box">
							<span class="error-icon">
								<img src="images/custom/vha-scj_Info_20_20.svg"/>
							</span>
							<div class="error-text-container">
								<span class="error-text-title"><Strong>Cart failed to update</Strong>
									<span id="header-error-box-close" class="header-error-box-close">X</span>
								</span><br>
								<span class="error-text">Changes could not be made to your order.  Please review and try again.</span>
							</div>
						</div>`);
                    $('#header-error-box-close').off('click').on('click', function () {
                        $('#vha-ssj-error').addClass("displaynone");
                    });
                    return false;
                }
            }

            //fixed plans - data fetching : dhana
            function fixedPlansWF(NetworkIdent, AccessTech, MASSpeed, CustSeg) {
                $(`.availableplansheadingcontainer1[data-device="fixedplans"] .current-plan-warning-box`).addClass("displaynone"); //remove banner
                $(`.availableplansheadingcontainer1[data-device="fixedplans"] .current-plan`).addClass("displaynone");
                $(`.availableplansheadingcontainer1[data-device="fixedplans"] .availableplans .current-plancontainer`).addClass("displaynone");
                $(`.availableplansheadingcontainer1[data-device="fixedplans"] .noPlans`).addClass("displaynone");
                $(`.availableplansheadingcontainer1[data-device="fixedplans"] .noCoverage`).addClass("displaynone");
                let ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                let Inputs = SiebelApp.S_App.NewPropertySet();
                Inputs.SetProperty("ProcessName", "VHA SSJ Fixed Plan Filter Process");
                Inputs.SetProperty("AccessTech", AccessTech);
                Inputs.SetProperty("NetworkIdent", NetworkIdent);
                Inputs.SetProperty("MASSpeed", MASSpeed);
                Inputs.SetProperty("CustSeg", CustSeg);
                let Output = ser.InvokeMethod("RunProcess", Inputs);
                if (Output.childArray[0].childArray[0].childArray.length != 0) {
                    jsonFixedPlans = Output.childArray[0].childArray[0].childArray;
                    let propositionValue = $('.availableplansheadingcontainer1[data-device="fixedplans"] #Selectbypropositionmenu').val();
                    propositionInitialized = 'N';
                    if (propositionValue === "Select" || propositionValue === null) {
                        propositionInitialized = 'N';
                        displayPlans(jsonFixedPlans, "fixedplans");
                    } else {
                        propositionInitialized = 'Y';
                    }
                }
            }

            function fixedPlansRendering(){ //dhana
                if (fixedCoverageCheckStatus === "Y") { //added by dhana
                    if (PriorityNetwork != "" && Technologytype != "" && Maxattainablespeed != "") {
                        $('.availableplansheadingcontainer1[data-device="fixedplans"] > div').not('.vha-availableplansheadingcontainer').removeClass('displaynone');
                        const isChecked = document.getElementById('retrievenbnplanonlycheckboxfx').checked;
                        if (isChecked) {
                            CustomerSegment = "SMB";
                        } else {
                            CustomerSegment = "";
                        }
                        fixedPlansWF(PriorityNetwork, Technologytype, Maxattainablespeed, CustomerSegment); //func call for fixedplans WF
						fixedModemWF(PriorityNetwork, Technologytype, Maxattainablespeed, "");
                        fixedCoverageCheckStatus = "N";
                    } else {
                        $('.availableplansheadingcontainer1[data-device="fixedplans"] > div').not('.vha-availableplansheadingcontainer').addClass('displaynone');
                        document.querySelector('.availableplansheadingcontainer1[data-device="fixedplans"] .vha-availableplansheadingcontainer')
                        .insertAdjacentHTML('afterend', '<div class="noPlans">No plans available.</div>');
                        document.querySelector('.vha-scj-st3-fx-devicestabs').style.minHeight = 'auto';
						//for modem
						$('#vha-scj-fx-modem-tab > div').not('.vha-ssj-tab-header-text').addClass('displaynone');
						document.querySelector('#vha-scj-fx-modem-tab .vha-ssj-tab-header-text')
						.insertAdjacentHTML('afterend', '<div class="noModem">No products available.</div>');
						document.querySelector('.vha-scj-st3-fx-devices').style.minHeight = 'auto';
                    }
                } else {
                    $('.availableplansheadingcontainer1[data-device="fixedplans"] > div').not('.vha-availableplansheadingcontainer').addClass('displaynone');
                    document.querySelector('.availableplansheadingcontainer1[data-device="fixedplans"] .vha-availableplansheadingcontainer')
                    .insertAdjacentHTML('afterend', '<div class="noCoverage">Perform a coverage check to view available plans.</div>');
                    document.querySelector('.vha-scj-st3-fx-devicestabs').style.minHeight = 'auto';
					//for Modem
					$('#vha-scj-fx-modem-tab > div').not('.vha-ssj-tab-header-text').addClass('displaynone');
					document.querySelector('#vha-scj-fx-modem-tab .vha-ssj-tab-header-text')
					.insertAdjacentHTML('afterend', '<div class="noModemDev">Perform a coverage check to view available products.</div>');
					document.querySelector('.vha-scj-st3-fx-devices').style.minHeight = 'auto';
                }
            }
			function fixedModemWF(NetworkIdent,AccessTech,MASSpeed,CustSeg)
			{
				$('#vha-scj-fx-modem-tab > .noModemDev').addClass('displaynone');
				$('#vha-scj-fx-modem-tab > .noModem').addClass('displaynone');
				$('.vha-scj-modem-tab .vha-scj-shipp-postal-cont').removeClass('displaynone');
				$('.vha-scj-modem-tab .vha-scj-brand-filter').removeClass('displaynone');
				$('.vha-scj-modem-tab .carosuel-main').removeClass('displaynone');

				let filterModemDev = ["Connect with device"]
				let svcWF = SiebelApp.S_App.GetService("Workflow Process Manager");
				let wfInputs = SiebelApp.S_App.NewPropertySet();
				wfInputs.SetProperty("ProcessName", "VHA SSJ Fixed Plan Filter Process");
				wfInputs.SetProperty("AccessTech", AccessTech);
				wfInputs.SetProperty("NetworkIdent", NetworkIdent);
				wfInputs.SetProperty("MASSpeed", MASSpeed);
				wfInputs.SetProperty("CustSeg", CustSeg);
				let wfOutput = svcWF.InvokeMethod("RunProcess", wfInputs);
				ModemData = wfOutput.childArray[0].childArray[0].childArray.filter(obj => filterModemDev.includes(obj.propArray.sType));
				filteredmodems = ModemData;
				updateCarousel(ActiveTab, FixedmodemIndex);
				//let devicemodels = MODEM_FIELDS.map((dev) => (dev.ProductName));
				let searchModemData = ModemData.map((dev) => dev.propArray["sSrcProdName"]);
				$(".vha-scj-search-modem").autocomplete({
					source: searchModemData.map(function (a) {
						return {
							label: a,
							value: a,
							type: "fixedModem"
						};
					}),
					minLength: 0,
					select: selectAutoCompleteVal
				});
			}
            function compatabilityCheck() { // dhana
                let dcode;
                let pcode;
                let deviceName = '';
                let planName = '';

                // Preferred: read selected values (new customers / explicit changes)
                if (ActiveTab === "mobile") {
                    dcode = currentRLI?.[0]?.DeviceItem?.[0]?.Item__Code;
                    deviceName = currentRLI?.[0]?.DeviceItem?.[0]?.Item__Name ?? '';
                    pcode = currentRLI?.[0]?.PlanItem?.Code;
                    planName = currentRLI?.[0]?.PlanItem?.Name ?? '';
                } else if (ActiveTab === "tablet") {
                    dcode = currentRLI?.[0]?.TabletItem?.[0]?.Item__Code;
                    deviceName = currentRLI?.[0]?.TabletItem?.[0]?.UI__Source_Product_Name ?? '';
                    pcode = currentRLI?.[0]?.PlanItem?.Code;
                    planName = currentRLI?.[0]?.PlanItem?.Name ?? '';
                } else if (ActiveTab === "fixedModem") {
                    dcode = currentRLI?.[0]?.FixedmodemItem?.[0]?.FixedModem__Code;
                    deviceName = currentRLI?.[0]?.FixedmodemItem?.[0]?.FixedModem__Name ?? '';
                    pcode = currentRLI?.[0]?.FixedPlanItem?.Code;
                    planName = currentRLI?.[0]?.FixedPlanItem?.Name ?? '';
                }

                //dhana commented
                // ---- NEW: If selected codes are missing (typical in existing-service edit), fallback to existing ----
                // if (dcode === undefined || pcode === undefined) { /*dhana updated*/
                //     const { exstPlanCode, exstDeviceCode, exstPlanName, exstDeviceName } = getExistingCodesForCompat();

                //     if (dcode === undefined && pcode !== undefined) {
                //         dcode = exstDeviceCode;
                //         if (deviceName === undefined && exstDeviceName !== undefined) {
                //             deviceName = exstDeviceName;
                //         }
                //     } else if (dcode !== undefined && pcode === undefined) {
                //         pcode = exstPlanCode;
                //         if (planName === undefined && exstPlanName !== undefined) {
                //             planName = exstPlanName;
                //         }
                //     }
                // }

                if (dcode != undefined && pcode != undefined) {
                    // Call WF
                    const check = compatabilityCheckWF(dcode, pcode);
                    $('#compat-warning').addClass("displaynone");

                    // Normalize invalid states
                    const invalid = (check === '' || check === '0' || check === 0 || check === false);
                    if (invalid) {
                        compatabilityCheckValidation(deviceName, planName); // banner/popup
                        return false; // BLOCK
                    }
                }
                // If valid, ensure any previous banner is removed 
                document.getElementById('compat-warning')?.remove();
                return true; // OK
            }

            //dhana commented
            // function getExistingCodesForCompat() { //dhana 
            //     // Are we editing an existing service?
            //     const isEditingExisting = document.querySelector('#vha-edit-lnk')?.getAttribute('data-status') === 'existing';
            //     if (!isEditingExisting) return { exstPlanCode: undefined, exstDeviceCode: undefined, exstPlanName: '', exstDeviceName: '' };

            //     // Find the existing service from scJson (using MSISDN)
            //     const eid = document.querySelector('#vha-edit-lnk')?.getAttribute('data-id'); // MSISDN
            //     const exstServ = scJson?.QuoteHeader?.ExistingServices?.[0]?.find(obj => obj.MSISDN === eid);

            //     // Plan 
            //     const rp = exstServ?.ListOfRatePlan?.RatePlan;
            //     const exstPlanCode = rp?.Code || rp?.SamId || rp?.Name || undefined;
            //     const exstPlanName = rp?.Name || '';

            //     // Device
            //     const li = exstServ?.ListOfAssetLineItemGPP?.AssetLineItemGPP;
            //     const arr = Array.isArray(li) ? li : (li ? [li] : []);
            //     const firstItem = arr[0];
            //     const exstDeviceCode = firstItem?.['Prod Integration Id'] || firstItem?.['Product Code'] || firstItem?.IntegrationId || undefined;
            //     const exstDeviceName = firstItem?.Name || '';

            //     return { exstPlanCode, exstDeviceCode, exstPlanName, exstDeviceName };
            // }

            function compatabilityCheckWF(deviceCode, planCode) { //dhana 261225
                let check = "";
                let ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                let Inputs = SiebelApp.S_App.NewPropertySet();
                Inputs.SetProperty("ProcessName", "VHA SSJ Product Info Process");
                Inputs.SetProperty("PlanCd", planCode);
                Inputs.SetProperty("DevCd", deviceCode);
                if (currentRLI[0].SrvType === "Upgrade Service")
                    Inputs.SetProperty("SrcType", "Upgrade");
                else
                    Inputs.SetProperty("SrcType", "Connect with device");
                Inputs.SetProperty("Type", "ValCd");
                let Output = ser.InvokeMethod("RunProcess", Inputs);
                if (Output) {
                    check = Output.childArray[0].propArray.NumRec;
                }
                return check;
            }

            function compatabilityCheckValidation(deviceName, planName) { //dhana
                $('#compat-warning').removeClass("displaynone");
                showCartItemExceededDialog("Cart item exceeded", "There are selected items that are incompatible with the Proposition/Plan selected. Please remove some items to proceed.");
                const $anchor = $('#vha-ssj-warning');

                if ($anchor.length === 0) {
                    console.warn('Warning container #vha-ssj-warning not found.');
                    return false; // couldn't show
                }
                let tab = "";
                if (ActiveTab === "mobile") {
                    tab = "Mobile";
                } else if (ActiveTab === "tablet") {
                    tab = "Tablet";
                } else if (ActiveTab === "fixedModem") {
                    tab = "Fixed";
                }
                // 👉 Do NOT hide the anchor here if you want the inserted banner to be visible & positioned correctly.
                // $('#vha-ssj-warning').addClass("displaynone"); // REMOVE or move this elsewhere if really needed

                // Build the warning HTML with a stable id to avoid duplicates
                const html = `
			    <div id="compat-warning" class="main-validations-warning-box" role="alert" aria-live="polite">
			      <span class="warning-icon" aria-hidden="true">
			        <img src="images/custom/menu-icons/exclamationCircleIcon.svg" alt="Warning" />
			      </span>
			      <span class="warning-text">
			        There are selected items that are incompatible with the Proposition/Plan selected.
			      </span>
			      <ul class="warning-details">
			        <li>${tab} - ${planName}, ${deviceName}</li>
			      </ul>
			    </div>
			  `;

                const existing = document.getElementById('compat-warning');
                if (existing) {
                    existing.outerHTML = html; // replace existing block (prevents duplicates)
                } else {
                    $anchor.after(html); // insert once after the anchor
                }

                return true; // shown
            }

            function showCartItemExceededDialog(title, msg) { //dhana /* renuka CM-6872 */
                var html = `<div id="VHA-infomsg-dialog">
							<div class="vha-header-infomsg">
								<h3>${title}</h3>
							    <span class="validation-popup-close">
								<img src="images/custom/menu-icons/Cross_20x20.svg"/> 
							    </span>					
							</div>
						    <div id="step2divider1" class="validationdividertop"></div>
								<span class="vha-body"> ${msg} </span>
						    <div id="step2divider2" class="validationdividerbottom"></div>
						    <div id="divider2bottom" class ="dividerbottom"></div>
						</div>`;
                $("#VHA-infomsg-dialog").remove();
                // remove any existing dialog
                $("body").append(html);
                var dialog = $("#VHA-infomsg-dialog").dialog({
                    modal: true,
                    resizable: false,
                    width: 650,
                    height: "auto",
                    title: "",
                    dialogClass: "vha-dialog",
                    open: function () {
                        $(".ui-dialog-titlebar").hide();
                        // hide default title bar
                    },
					buttons: (title === "Update your selection") ? {
						"Go back": function () {
							$(this).dialog("close");
						},
						"OK, continue": function () {
							addToCartValidationChecks();
							$(this).dialog("close");
						}
					} : {
						"Close": function () {
							$(this).dialog("close");
						}
					},
					create: function () {
						var buttons = $(this).parent().find(".ui-dialog-buttonpane button");
						if (title === "Update your selection") {
							buttons.eq(0).addClass("btn-go-back");
							buttons.eq(1).addClass("btn-ok-continue");
						} else {
							buttons.eq(0).addClass("btn-close");
						}
					}
				});
                 // $("#VHA-infomsg-close-btn").off("click").on("click", function () {
                //     dialog.dialog("close");
                //     $("#VHA-infomsg-dialog").remove();
                // });
									
					$(".btn-go-back").off("click").on("click", function() {
					        allowAddToCart = false;
					        $("#VHA-infomsg-dialog").remove();
					    });
					
					    // OK, Proceed button
					    $(".btn-ok-continue").off("click").on("click", function() {
					        allowAddToCart = true;
					        $("#VHA-infomsg-dialog").remove();
					        $(".vha-scj-step3-nxt").trigger("click"); // re-trigger Add to Cart
					    });

                $(".validation-popup-close")
                .off("click")
                .on("click", function () {
                    dialog.dialog("close");
                    $("#VHA-infomsg-dialog").remove();
                });
            }
            function isFixedServiceLimitExceeded() {//dhana
                // let fixedCount = scJson.QuoteHeader.RootItem.filter(item =>
                //     item.SrvType === "New Service" && (
                //         (item.FixedPlanItem && item.FixedPlanItem.length > 0) ||
                //         (item.FixedmodemItem && item.FixedmodemItem.length > 0)
                //     )
                // ).length;
				
				let fixedCount = scJson.QuoteHeader.RootItem.filter(item =>
				    item.SrvType?.trim().toLowerCase() === "new service" &&
				    (
				        item.FixedPlanItem || // exists (object or array)
				        item.FixedModemItem || item.FixedmodemItem // handle casing
				    )
				).length;
				
				// console.log(fixedCount);
                let currentHasFixed = (
                    currentRLI[0]?.FixedPlanItem && currentRLI[0]?.FixedPlanItem?.Name
                ) || (
                        currentRLI[0].FixedmodemItem && currentRLI[0].FixedmodemItem.length > 0
                    );

                return (fixedCount >= 1 && currentHasFixed);
            }
            function addToCartValidationChecks(data) { //dhana
                $('#compat-warning').removeClass("displaynone");
                let msg = "";
                let warningtext = "";
                let title = "";

                if (data === "exceedServices") {
                    warningtext = "Adding these items to cart will exceed the allowable number of services for this billing account.";
                    msg = "Adding the selected items to cart will exceed the allowable number of services for this billing account. Please remove some items to proceed.";
                    title = "Cart item exceeded";
                    showCartItemExceededDialog(title, msg);
                }
                else if (data === "exceedServiceCount") {
                    warningtext = "Adding these items to cart will exceed the allowable number of payment plans for this billing account.";
                    msg = "Adding the selected items to cart will exceed the allowable number of payment plans for this billing account. Please remove some items to proceed.";
                    title = "Update your selection";
                    showCartItemExceededDialog(title, msg);
					return allowAddToCart;
                }
                else if (data === "exceedFixedFWA") {
                    warningtext = "Adding more than 1 fixed and FWA services into a quote is not allowed.";
                }
                const $anchor = $('#vha-ssj-warning');

                if ($anchor.length === 0) {
                    console.warn('Warning container #vha-ssj-warning not found.');
                    return false;
                }

                let tab = "";
                if (ActiveTab === "mobile") {
                    tab = "Mobile";
                } else if (ActiveTab === "tablet") {
                    tab = "Tablet";
                } else if (ActiveTab === "fixedModem") {
                    tab = "Fixed";
                }

                // Build warning block
                let html = `
        <div id="compat-warning" class="main-validations-warning-box" role="alert" aria-live="polite">
            <span class="warning-icon" aria-hidden="true">
                <img src="images/custom/menu-icons/exclamationCircleIcon.svg" alt="Warning" />
            </span>
            <span class="warning-text">
                ${warningtext}
            </span>
        </div>
    `;

                const existing = document.getElementById('compat-warning');
                if (existing) {
                    existing.outerHTML = html; // replace existing block
                } else {
                    $anchor.after(html); // insert once after the anchor
                }

                //Append selected items list inside the warning container
                const $warningText = $('#compat-warning .warning-text');

                if (currentRLI && currentRLI.length > 0) {
                    let listHtml = "<ul class='selected-items-list'>";
                    currentRLI.forEach(item => {

                        let mainLineParts = [];
                        let tabName = ""; // will be set when we push the first relevant value

                        const pushWithTab = (value, label) => {
                            if (value) {
                                if (!tabName)
                                    tabName = label; // set tab on first push
                                mainLineParts.push(value); // push the actual part
                            }
                        };

                        // Plans
                        const mobilePlan = item.PlanItem?.Name || "";
                        const fixedPlan = item.FixedPlanItem?.Name || "";

                        // Devices
                        const mobileDevice = item.DeviceItem?.[0]?.Item__Name || "";
                        const tabletDevice = item.TabletItem?.[0]?.UI__Source_Product_Name || "";
                        const fixedDevice = item.FixedmodemItem?.[0]?.FixedModem__Name || "";

                        // Push with labels
                        pushWithTab(mobilePlan, "Mobile");
                        pushWithTab(fixedPlan, "Fixed");
                        pushWithTab(mobileDevice, "Mobile");
                        pushWithTab(tabletDevice, "Tablet");
                        pushWithTab(fixedDevice, "Fixed");

                        const mainLine = mainLineParts.join(", ");
                        if (mainLine) {
                            // if tabName is still empty, fall back to "Unknown"
                            listHtml += `<li>${tabName || "Unknown"} - ${mainLine}</li>`;
                        }

                        // Accessories
                        if (item.AccItem && item.AccItem.length) {
                            item.AccItem.forEach(acc => {
                                listHtml += `<li>Accessories - ${acc.Accessory__Name}</li>`;
                            });
                        }

                        // Wearables
                        if (item.SecondaryItem && item.SecondaryItem.length) {
                            item.SecondaryItem.forEach(wear => {
                                listHtml += `<li>Wearables - ${wear.Item__Name}</li>`;
                            });
                        }
                    });
                    listHtml += "</ul>";

                    $warningText.append(listHtml);
                }

                return true;
            }

            function checkCartItemLimit() { //dhana
                let totalItems = 0;

                if (currentRLI && currentRLI.length > 0) {
                    currentRLI.forEach(item => {
                        // Count plans
                        if (item.PlanItem?.Name)
                            totalItems += 1;
                        if (item.FixedPlanItem?.Name)
                            totalItems += 1;

                        // Count devices
                        if (item.DeviceItem && item.DeviceItem.length > 0)
                            totalItems += item.DeviceItem.length;
                        if (item.TabletItem && item.TabletItem.length > 0)
                            totalItems += item.TabletItem.length;
                        if (item.FixedmodemItem && item.FixedmodemItem.length > 0)
                            totalItems += item.FixedmodemItem.length;

                        // Count accessories
                        if (item.AccItem && item.AccItem.length > 0)
                            totalItems += item.AccItem.length;

                        // Count wearables
                        if (item.SecondaryItem && item.SecondaryItem.length > 0)
                            totalItems += item.SecondaryItem.length;
                    });
                }

                return totalItems;
            }

            function removeDuplicatePlans(jsonAllplans) { //dhana- CM-6359
                // 1) Group by Plan_Code
                const groupedPlans = {};
                (Array.isArray(jsonAllplans) ? jsonAllplans : []).forEach(obj => {
                    const code = obj?.propArray?.Plan_Code;
                    if (!code)
                        return;
                    (groupedPlans[code] ??= []).push(obj);
                });

                // 2) Determine preference based on SrvType (SAFE)
                const srvType = currentRLI?.[0]?.SrvType ?? '';
                const isUpgrade = String(srvType).trim().toLowerCase() === 'upgrade service';
                const preferType = isUpgrade ? 'UniqueRPC' : 'UniquePlan';

                // Helpers
                const normalizeType = (t) => String(t || '').trim().toLowerCase();
                const normalizeTypeRelaxed = (t) => normalizeType(t).replace(/\s+/g, ''); // 'Unique RPC' -> 'uniquerpc'

                // Prefer 'UniqueRPC' for upgrade, else 'UniquePlan' (case/space tolerant)
                const isPreferredType = (obj) => {
                    const t = obj?.propArray?.Type;
                    return (
                        normalizeType(t) === normalizeType(preferType) ||
                        normalizeTypeRelaxed(t) === normalizeTypeRelaxed(preferType));
                };

                // 3) Selection rule per Plan_Code
                const pickBestForCode = (records) => {
                    if (!Array.isArray(records) || records.length === 0)
                        return undefined;
                    const preferred = records.find(isPreferredType);
                    return preferred ?? records[0]; // Fallback: preserve original order
                };

                // 4) Build outputs
                const removedRecords = [];
                const dedupedPlans = [];

                // (Optional) diagnostics
                // console.log('Grouped plan codes:', Object.keys(groupedPlans));
                // console.log('Group sizes:', Object.entries(groupedPlans).map(([code, arr]) => ({ code, size: arr.length })));
                // console.log('srvType:', srvType, 'preferType:', preferType);

                try {
                    Object.values(groupedPlans).forEach((records) => {
                        if (!Array.isArray(records) || records.length === 0)
                            return;

                        if (records.length === 1) {
                            dedupedPlans.push(records[0]);
                            return;
                        }

                        const best = pickBestForCode(records);
                        dedupedPlans.push(best);

                        // Collect removed ones
                        records.forEach(r => {
                            if (r !== best)
                                removedRecords.push(r);
                        });
                    });

                    // console.log('Removed duplicates count:', removedRecords.length);
                } catch (e) {
                    console.error('[DIAG] Exception inside loop:', e);
                }

                // IMPORTANT: return the deduped list (Pattern 1)
                return dedupedPlans;
            }

            function hasPendingSelectionIn(tabKey) { //dhana
                // Map tab keys to the DOM sections we render
                const map = {
                    mobile: {
                        deviceCards: '.vha-scj-mobiletab .carosuel-main[data-id="mobile"] .vha-scj-card.selected-card',
                        plans: '.availableplansheadingcontainer1[data-device="mobile"] .selected-card-plan'
                    },
                    tablet: {
                        deviceCards: '.vha-scj-tablets-tab .carosuel-main[data-id="tablet"] .vha-scj-card.selected-card',
                        plans: '.availableplansheadingcontainer1[data-device="tablet"] .selected-card-plan'
                    },
                    fixed: {
                        // Modem/device selection + fixed plans selection
                        deviceCards: '.vha-scj-st3-fx-devices .carosuel-main[data-id="fixedModem"] .vha-scj-card.selected-card',
                        plans: '.availableplansheadingcontainer1[data-device="fixedplans"] .selected-card-plan'
                    }
                };

                const cfg = map[tabKey];
                if (!cfg)
                    return false;

                const hasDevice = $(cfg.deviceCards).length > 0;
                const hasPlan = $(cfg.plans).length > 0;

                return hasDevice || hasPlan;
            }

            function renderGlobalWarning(msg, { //dhana
            } = {}) {
                const $box = $('#vha-ssj-warning');
                if ($box.length === 0) {
                    console.warn('Warning container #vha-ssj-warning not found.');
                    return;
                }

                // Build markup if not present
                const html = `
                <div class="header-validations-warning-box">
                <span class="warning-icon">
                    <img src="images/custom/menu-icons/exclamationCircleIcon.svg" alt="Warning"/>
                </span>
                <span class="warning-text"></span>
                </div>
            `;
                if ($box.find('.header-validations-warning-box').length === 0) {
                    $box.html(html);
                }

                // Apply dynamic colors to #vha-ssj-warning
                $('#vha-ssj-warning').css({
                    backgroundColor: '#FEE7E6', // light red background
                    borderColor: '#CE0000', // dark red border
                    borderStyle: 'solid', // ensure border style
                    borderWidth: '1px' // ensure border width
                });

                // Set text and show
                $box.removeClass('displaynone')
                .find('.warning-text').text(msg);

                $box.attr({
                    role: 'alert',
                    'aria-live': 'polite'
                });

            }

            function showTabSwitchWarning(tabKey) { //dhana
                let msg;

                if (tabKey === 'mobile') {
                    msg = 'Please first add selected items to the cart in mobile phones or deselect.';
                } else if (tabKey === 'tablet') {
                    msg = 'Please first add selected items to the cart in tablets & mbb or deselect.';
                } else { // fixed
                    msg = 'Please first add selected items to the cart in fixed plans & devices or deselect.';
                }

                renderGlobalWarning(msg);
            }

            function blockIfPendingSwitchTo(targetTabKey, e) { //dhana
                // Check the other two keys first, in a consistent order
                const keys = ['mobile', 'tablet', 'fixed'].filter(k => k !== targetTabKey);

                // If any 'other' tab has selections, block the switch and warn for that tab
                const pendingTab = keys.find(k => hasPendingSelectionIn(k));
                if (pendingTab) {
                    e && e.preventDefault();
                    e && e.stopPropagation();
                    showTabSwitchWarning(pendingTab);
                    return true;
                }
                return false;
            }

            function resetWarningThemeToDefault() { //dhana
                const $box = $('#vha-ssj-warning');
                if ($box.length === 0)
                    return;

                // Remove inline styles to fall back to CSS defaults
                $box.css({
                    backgroundColor: '#fef7e0',
                    borderColor: '#f26522'
                });
            }

            //stock status functions  : Hari
            function callStockCheckWorkflow(productCodes) {
                new Promise(function (resolve, reject) {
                    setTimeout(() => {
                        try {
                            const BS = SiebelApp.S_App.GetService("Workflow Process Manager");
                            const Inputs = SiebelApp.S_App.NewPropertySet();
                            Inputs.SetProperty("ProcessName", "VHA SSJ Stock Check Process");
                            Inputs.SetProperty("OrdFunction", "Acquisition");
                            let postcode = "";
                            if (ActiveTab === "mobile") {
                                let fullValue = $('#vha-scj-shipp-postal-code-mobile').val();
                                postcode = (fullValue || "").replace(/\D/g, '');
                            } else if (ActiveTab === "tablet") {
                                let fullValue = $('#vha-scj-shipp-postal-code-tablet').val();
                                postcode = (fullValue || "").replace(/\D/g, '');
                            } else if (ActiveTab === "accessory") {
                                let fullValue = $('#vha-scj-shipp-postal-code-accessory').val();
                                postcode = (fullValue || "").replace(/\D/g, '');
                            } else {
                                let fullValue = $('#vha-scj-shipp-postal-code-Wearble').val();
                                postcode = (fullValue || "").replace(/\D/g, '');
                            }

                            Inputs.SetProperty("PostCode", postcode);
                            Inputs.SetProperty("QuoteId", "");

                            let srcType = "";
                            let srcVal = "";
                            let tabval = "";
                            // Determine SrcType and SrcVal based on tab
                            switch (ActiveTab) {
                            case "mobile":
                            case "tablet":
                                tabval = 0;
                                srcType = "VHA SSJ Product Info IO";
                                let planType = ActiveTab === 'mobile' ? 'Voice' : 'MBB';
                                srcVal = productCodes.map(code => {
                                    return `([VHA SSJ Product Info.Type] = '${code.devicetype}' AND [VHA SSJ Product Info.Plan_Type] = '${planType}' AND [VHA SSJ Product Info.Product_Code] = '${code.productId}')`;
                                }).join(" OR ");
                                break;

                            case "Wearble":
                                tabval = 1;
                                srcType = "VHASSJWearableIO";
                                //srcVal = productCodes.map(code =>
                                //`[VHA Secondary Device Matrix UI BC.Product Code] = '${code}'`).join(" OR ");

                                srcVal = `(${productCodes
                                    .map(code => `[VHA Secondary Device Matrix UI BC.Product Code] = '${code}'`)
                                    .join(' OR ')}) AND [VHA Secondary Device Matrix UI BC.VHA Version Status] = 'Live'`;

                                break;

                            case "accessory":
                                tabval = 1;
                                srcType = "VHASSJAccessoryMatrixIO";
                                //srcVal = productCodes.map(code =>
                                //`[VHA Accessory Matrix BC.Product Code] = '${code}'`).join(" OR ");

                                srcVal = `(${productCodes
                                    .map(code => `[VHA Accessory Matrix BC.Product Code] = '${code}'`)
                                    .join(' OR ')}) AND [VHA Accessory Matrix BC.Version Status] = 'Live'`;

                                break;

                            default:
                                break;
                            }
                            Inputs.SetProperty("SrcType", srcType);
                            Inputs.SetProperty("SrcVal", srcVal);
                            const Output = BS.InvokeMethod("RunProcess", Inputs);
                            const resultSet = Output?.GetChildByType("ResultSet");

                            $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).addClass("displaynone");
                            const outSiebMsg = resultSet?.GetChildByType("OutSiebMsg");
                            const finalOutput = outSiebMsg?.childArray?.[0]?.childArray?.[0]?.childArray?.[tabval]?.childArray;

                            const hasError1001 = finalOutput.some(obj =>
                                    obj.propArray?.ErrorCode === '1001');

                            if (hasError1001) {
                                //alert("stock check failed");
                                $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).removeClass("displaynone");
                                $(`.vha-scj-tabs-cont-main .current-plan-warning-box .warning-text`).text("Stock availability and/or Estimated Shipment Date (ESD) check failed. Please check stock and/or ESD manually and raise a Siebel Support ticket if you continue to receive this error.");
                            }
                            resolve(finalOutput);
                        } catch (e) {
                            reject(e);
                        }
                    }, 0);
                }).then(function (output) {
                    //console.log("Workflow executed successfully:", output);
                    let stockMap = {};
                    output.forEach(obj => {
                        stockMap[obj.propArray.SKU] = obj.propArray.StockAvailability;
                    });
                    let deliverydateMap = {};
                    let shipmentdateMap = {};
                    output.forEach(obj => {
                        deliverydateMap[obj.propArray.SKU] = obj.propArray.EstDeliveryDt;
                        shipmentdateMap[obj.propArray.SKU] = obj.propArray.EstShipmentDt; //CM-6132
                    });
                    updateVisibleStockText(stockMap, deliverydateMap, shipmentdateMap);

                }).catch(function (error) {
                    //console.error("Workflow execution failed:", error);
                });
            }
            /*function getVisibleProductCodes() {
            const productCodes = [];
            $(`.carosuel-main[data-id="${ActiveTab}"] .vha-scj-card`).each(function () {
            if ($(this).is(":visible")) {
            const productId = $(this).attr("data-product-id");
            if (productId) {
            productCodes.push(productId);
            }
            }
            });
            return productCodes;
            } */
            function getVisibleProductCodes() {
                const productCodes = [];
                if (ActiveTab === 'mobile' || ActiveTab === 'tablet') {
                    $(`.carosuel-main[data-id="${ActiveTab}"] .vha-scj-card`).each(function () {
                        if ($(this).is(":visible")) {
                            let productId = $(this).attr("data-product-id");
                            let devicetype = $(this).attr("data-devicetype");
                            if (devicetype === "Connect with device" || devicetype === "UniqueDevice") {
                                devicetype = "UniqueDevice";
                            } else if (devicetype === "Upgrade RRP on Installment" || devicetype === "RRPInsUniqueDevice") {
                                devicetype = "RRPInsUniqueDevice";
                            } else if (devicetype === "Upgrade to New plan" || devicetype === "UpgUniqueDevice") {
                                devicetype = "UpgUniqueDevice";
                            }

                            if (productId) {
                                productCodes.push({
                                    productId,
                                    devicetype
                                });
                            }
                        }
                    });
                } else {
                    $(`.carosuel-main[data-id="${ActiveTab}"] .vha-scj-card`).each(function () {
                        if ($(this).is(":visible")) {
                            const productId = $(this).attr("data-product-id");
                            if (productId) {
                                productCodes.push(productId);
                            }
                        }
                    });
                }

                return productCodes;
            }

            function updateVisibleStockText(stockMap, deliverydateMap, shipmentdateMap) {

                $(`.carosuel-main[data-id="${ActiveTab}"] .vha-scj-card:visible`).each(function () {
                    const $card = $(this);
                    const productId = $card.attr("data-product-id");
                    const dataProdId = $card.attr("data-product-id");
                    let status = stockMap[productId];
                    const deliverydate = deliverydateMap[productId];
                    const shipmentDate = shipmentdateMap[productId]; //Marvin: Added for CM-6132

                    if (!status) {
                        status = stockMap[dataProdId];
                    }
                    if (status.length > 0 && status !== undefined) {
                        const $stockContainer = $card.find('.vha-scj-stock');
                        const $statusEl = $card.find('.vha-scj-stock-status');
                        let statusText = '';
                        //$card.find('.vha-scj-delivery-date').text(deliverydate);//Marvin: Remove for CM-6132
                        switch (status) {
                        case 'Available':
                            statusText = 'In Stock';
                            $card.find('.vha-delivery-div')[0].firstChild.nodeValue = "Estimated delivery date";
                            $card.find('.vha-scj-delivery-date').text(deliverydate); //CM-6132
                            $card.find('.vha-delivery-div').removeClass("displaynone"); //Jeeten: CM-6470
                            break;
                        case 'Out of Stock':
                            statusText = 'Out of Stock';
                            $card.find('.vha-delivery-div')[0].firstChild.nodeValue = "Estimated shipping date";
                            $card.find('.vha-scj-delivery-date').text(shipmentDate); //CM-6132
                            $card.find('.vha-delivery-div').removeClass("displaynone"); //Jeeten: CM-6470
                            break;
                        case 'Non-Orderable':
                            statusText = 'Out of Stock';
                            $card.find('.vha-delivery-div')[0].firstChild.nodeValue = "Estimated shipping date";
                            $card.find('.vha-scj-delivery-date').text(shipmentDate); //CM-6132
                            break;
                        case 'Back Order':
                            statusText = 'Back-order';
                            $card.find('.vha-delivery-div')[0].firstChild.nodeValue = "Estimated shipping date";
                            $card.find('.vha-scj-delivery-date').text(shipmentDate); //CM-6132
                            break;
                        case 'Low Stock':
                            statusText = 'Low Stock';
                            $card.find('.vha-delivery-div')[0].firstChild.nodeValue = "Estimated delivery date";
                            $card.find('.vha-scj-delivery-date').text(deliverydate); //CM-6132
                            $card.find('.vha-delivery-div').removeClass("displaynone"); //Jeeten: CM-6470
                            break;
                        default:
                            statusText = '';
                        }
                        //Marvin: Added for CM-5584
                        if (statusText === "Out of Stock") {
                            if ($card.find('.stock-check-success')) {
                                $card.find('.stock-check-success').removeClass('stock-check-success').addClass('stock-check-NO')
                            }
                            if ($card.find('.stock-check-LS')) {
                                $card.find('.stock-check-LS').removeClass('stock-check-LS').addClass('stock-check-NO')
                            }
                        } else if (statusText === "Low Stock") {
                            if ($card.find('.stock-check-success')) {
                                $card.find('.stock-check-success').removeClass('stock-check-success').addClass('stock-check-LS')
                            }
                            if ($card.find('.stock-check-NO')) {
                                $card.find('.stock-check-NO').removeClass('stock-check-NO').addClass('stock-check-LS')
                            }
                        } else if (statusText === "In Stock" || statusText === "Back-order") {
                            if ($card.find('.stock-check-LS')) {
                                $card.find('.stock-check-LS').removeClass('stock-check-LS').addClass('stock-check-success')
                            }
                            if ($card.find('.stock-check-NO')) {
                                $card.find('.stock-check-NO').removeClass('stock-check-NO').addClass('stock-check-success')
                            }
                        }
                        $statusEl.text(statusText);
                        $stockContainer.show();
                    } else {
                        $card.find('.vha-scj-stock')[0].style = "display: none";
                        //return;
                    }
                });
            }
            // stock status completed: Hari

            function checkstocktable(latitude, longitude) {
                let fullValue = $('.vha-scj-check-str-popup-input').val();
                let postcode = (fullValue || "").replace(/\D/g, '');

                TheApplication().SetProfileAttr("SKUCd", productCode);
                TheApplication().SetProfileAttr("StorePostCd", postcode);
                //Marvin : Added for CM-6229
                TheApplication().SetProfileAttr("Longitude", longitude);
                TheApplication().SetProfileAttr("Latitude", latitude);

                ser = SiebelApp.S_App.GetService("VF BS Process Manager");
                psInp = SiebelApp.S_App.NewPropertySet();
                psInp.SetProperty("Service Name", "VHA Search Store VBC BS");
                psInp.SetProperty("Business Component Name", "VHA Search Store VBC");
                psInp.SetProperty("Method Name", "Query");
                Output = ser.InvokeMethod("Run Process", psInp);
                if (Output.GetChildByType('ResultSet')) {
                    checkstoredata = Output.GetChildByType('ResultSet').childArray;
                    renderTable(1);
                }

            }
            function renderTable(page = 1) {
                VhaCheckStore_Cur_Page = page;
                const start = (page - 1) * VhaCheckStore_Per_Page;
                const end = start + VhaCheckStore_Per_Page;
                const pageData = checkstoredata.slice(start, end);

                const $modal = $('.vha-scj-check-str-popup-overlay');
                const $tbody = $modal.find('.vha-scj-check-str-popup-table tbody');
                $tbody.empty();

                pageData.forEach(obj => {
                    let row = obj.propArray;
                    $tbody.append(`
							<tr>
							  <td>${row['Store Business Name']}</td>
							  <td>${row['Store Code']}</td>
							  <td>${row['Device Availability']}</td>
							  <td tabindex="0" class="vha-scj-check-str-popup-hours" title="${row['Trading Hours']}">${row['Trading Hours']}</td>
							  <td>${row['Store Address']}</td>
							</tr>
						  `);
                });

                $modal.find('.vha-scj-check-str-popup-table').show();
                $modal.find('.vha-scj-check-str-popup-pagination-controls').show();

                const total = checkstoredata.length;
                const showingStart = start + 1;
                const showingEnd = Math.min(end, total);

                $modal.find('.vha-scj-check-str-popup-pagination-info').text(`${showingStart}-${showingEnd} of ${total} items`);
                $modal.find('.vha-scj-check-str-popup-prev').prop('disabled', page === 1);
                $modal.find('.vha-scj-check-str-popup-next').prop('disabled', end >= total);
            }

            var selectAutoCompleteVal = function (e, u) {
                //e.preventDefault();
                $(this).val(u.item.value);
                switch (u.item.type) {
                case "data":
                    //var sDataAddOnObj = scJson.QuoteHeader.RootItem.PackItem;
                    var sDataAddOnObj = currentRLI.PackItem.filter(function (item) {
                        return item.UIType == "Data";
                    });
                    var tempLength = sDataAddOnObj.length;
                    if (tempLength <= 0)
                        sDataAddOnObj = {};
                    else
                        sDataAddOnObj = sDataAddOnObj[0];
                    if (u.item.dollar == undefined) {
                        u.item.dollar = 0;
                    }
                    sDataAddOnObj.Action = "Add";
                    sDataAddOnObj.Type = "Addon";
                    sDataAddOnObj.UIType = "Data";
                    sDataAddOnObj.Name = u.item.value;
                    sDataAddOnObj.ProdIntegrationId = "";
                    sDataAddOnObj.Price = u.item.dollar;
                    sDataAddOnObj.UIdivid = $('.vha-sc-dataaddons-main ul input[type="radio"]:checked').attr('id');
                    if (tempLength <= 0)
                        currentRLI.PackItem.push(sDataAddOnObj);

                    var DataPrice = sDataAddOnObj.Price;
                    if (DataPrice == "") {
                        DataPrice = "0.00";
                    }
                    $(".vha-sc-cart-datacost").text("$" + DataPrice);
                    //updateSessionDetails(DataPrice, "DataAddOns", "Add");
                    //totalIndicativeCostCalc();
                    break;
                    //vasavi added for PKE
                case "iddTerm":
                    var sIddAddOnObj = currentRLI.PackItem.filter(function (item) {
                        return item.UIType == "IDD";
                    });
                    if (sIddAddOnObj.length > 0) {
                        sIddAddOnObj[0].Period = u.item.value;
                    };
                    break;
                case "idd":
                    var sIddAddOnObj = currentRLI.PackItem.filter(function (item) {
                        return item.UIType == "IDD";
                    });
                    var tempLength = sIddAddOnObj.length;
                    if (tempLength <= 0)
                        sIddAddOnObj = {};
                    else
                        sIddAddOnObj = sIddAddOnObj[0];
                    if (u.item.dollar == undefined) {
                        u.item.dollar = 0;
                    }
                    sIddAddOnObj.Action = "Add"
                        sIddAddOnObj.Type = "Addon";
                    sIddAddOnObj.UIType = "IDD";
                    sIddAddOnObj.Name = u.item.value;
                    sIddAddOnObj.ProdIntegrationId = "";
                    sIddAddOnObj.Price = u.item.dollar;
                    sIddAddOnObj.UIdivid = $('.vha-sc-iddaddons-main ul input[type="radio"]:checked').attr('id');
                    if (tempLength <= 0)
                        currentRLI.PackItem.push(sIddAddOnObj);

                    var IddPrice = sIddAddOnObj.Price;
                    if (IddPrice == "") {
                        IddPrice = "0.00";
                    }
                    $(".vha-sc-cart-iddcost").text("$" + IddPrice);
                    //updateSessionDetails(IddPrice, "IddAddOns", "Add");
                    //totalIndicativeCostCalc();
                    break;
                case "GlobalDeviceSearch":
                    if ($(this).val() != "") {
                        $('.scj-filtermobiles').prop('checked', false);
                        filteredDevices = DevicesGrouped.filter(device =>
                                device.name.toLowerCase() === $(this).val().toLowerCase());
                        //CreateDeviceTiles(searcheddevice,"mobile");
                        MobilecurrentIndex = 0;
                        updateCarousel(ActiveTab, MobilecurrentIndex);
                    }
                    break;
                case "TabletsSearch":
                    if ($(this).val() != "") {
                        $('.scj-filtertablets').prop('checked', false);
                        filteredTablets = Tabletdata.filter(device =>
                                device.name.toLowerCase() === $(this).val().toLowerCase());
                        //CreateDeviceTiles(searcheddevice,"tablet");
                        TabletcurrentIndex = 0;
                        updateCarousel(ActiveTab, TabletcurrentIndex);
                    }
                    break;
                case "GlobalPlanSearch":
                    pegaflag = "N";
                    selectedplanTxt = "Others";
                    //$("#vha-sc-nbaofferbtn").removeClass("VHASCDisplayNone");
                    $(".vhascplantype").removeClass("applet-button-active");
                    var planFilter = [];
                    if ($(this).val() != "") {
                        for (i = 0; i < sRsnBasedplnresp.length; i++) {
                            if (sRsnBasedplnresp[i]._source.Plan_Name.toLowerCase() == $(this).val().toLowerCase()) {
                                planFilter.push(sRsnBasedplnresp[i]);
                                var tsPlan = tsPlantype.filter(function (a) {
                                    return sRsnBasedplnresp[i]._source.Plan_Type == a.SiebelName;
                                });
                                if (tsPlan.length) {
                                    $("#" + tsPlan[0]["Id"]).addClass("applet-button-active");
                                }
                            }
                        }
                    } else {
                        planFilter = sRsnBasedplnresp;
                    }
                    createPlanTiles(planFilter);
                    break;
                case "SecondaryDevice":
                    if ($(this).val() != "") {

                        $('.scj-filterwearbles').prop('checked', false);
                        filteredWearables = Wearablesdata.filter(device =>
                                device.name.toLowerCase() === $(this).val().toLowerCase());
                        //CreateWearbleTiles(searcheddevice,"Wearble");
                        WearblecurrentIndex = 0;
                        updateCarousel(ActiveTab, WearblecurrentIndex);
                    }
                    break;
                case "Secondary Device Varient":
                    $('#vha-sc-wear-add-btn').attr("Productcd", u.item.prodcd);
                    break;
                case "Accessory":
                    if ($(this).val() != "") {
                        $('.scj-filteraccessories').prop('checked', false);
                        filteredAccessories = Accessoriesdata.filter(obj =>
                                obj.propArray["Device Name"].toLowerCase() === $(this).val().toLowerCase());
                        //CreateAccessoryTiles(searcheddevice);
                        AccessorycurrentIndex = 0;
                        updateCarousel(ActiveTab, AccessorycurrentIndex);

                    }
                    break;
                case "fixedModem":
                    if ($(this).val() != "") {
                        //filteredmodems = MODEM_FIELDS.filter(obj =>
                        filteredmodems = ModemData.filter(obj =>
                                obj.propArray.sSrcProdName.toLowerCase() === $(this).val().toLowerCase());
                        //CreateAccessoryTiles(searcheddevice);
                        FixedmodemIndex = 0;
                        updateCarousel('fixedModem', FixedmodemIndex);
                    }
                    break;
                case "AccessoryName": //jan 23
                    $('#vha-sc-acces-add-btn').attr("Productcd", u.item.prodcd);
                    break;
                case "Device Care":
                    var currectDvc = currentRLI.DeviceItem.filter(function (item) {
                        return item.Action == "Add";
                    });
                    if (currectDvc.length > 0) {
                        currectDvc[0].Insurance = u.item.value;
                        currectDvc[0].InsPri = "15.00";
                        currentRLI.DeviceIns = "15.00";
                    }
                    $('#vha-sc-cart-dvccarecost').text("$15.00");
                    break;
                    /*case "SD Device Care":
                    var currectSDDvc = currentRLI.SDItem.filter(function(item){
                    return item.Action == "Add";
                    });
                    if(currectSDDvc.length>0){
                    currectSDDvc[0].Insurance = u.item.value;
                    currectSDDvc[0].InsPri = 10.00;
                    }
                    break;*/
                }
            };

            //Marvin: Created to save Json/DOM in Database
            function fnSaveJsonDomToDB(ObjId, Type, ObjMsg) {
                var wfBSS = SiebelApp.S_App.GetService("Workflow Process Manager");
                var wfInput = SiebelApp.S_App.NewPropertySet();

                var config = {};
                config.async = true; // Enable asynchronous call
                config.scope = this; // Set the scope for the callback function
                config.cb = function (methodName, inputPS, outputPS) {
                    console.log(outputPS.GetChild(0).propArray["Error Message"]);
                };

                var SiebMsg = SiebelApp.S_App.NewPropertySet();
                var Header = SiebelApp.S_App.NewPropertySet();
                var ListOfHeader = SiebelApp.S_App.NewPropertySet();
                ListOfHeader.SetType("ListOfVHASSJTemporaryCartDetailsIO");
                Header.SetType("VHA SSJ Temp Cart Details");
                Header.SetProperty("ParentOrderId", ObjId);
                Header.SetProperty("CartDetails", ObjMsg);
                Header.SetProperty("RecordType", Type); //JSON or DOM
                SiebMsg.SetType("SiebelMessage");
                ListOfHeader.AddChild(Header);
                SiebMsg.AddChild(ListOfHeader);
                SiebMsg.SetProperty("IntObjectName", "VHASSJTemporaryCartDetailsIO");
                SiebMsg.SetProperty("IntObjectFormat", "Siebel Hierarchical");
                SiebMsg.SetProperty("MessageId", "4-1CR1IU");
                SiebMsg.SetProperty("MessageType", "Integration Object");
                wfInput.AddChild(SiebMsg);
                wfInput.SetProperty("Object Id", ObjId);
                wfInput.SetProperty("ProcessName", "VHA SSJ Upsert Query Cart Details Process WF");
                wfInput.SetProperty("Method", "Upsert");
                console.log(wfInput);
                wfBSS.InvokeMethod("RunProcess", wfInput, config);
            }
            //Marvin: Created to retrieve line item after prod config
            function fnCartUpdfrProdCon(QuoteId) {
                let wfBSS = SiebelApp.S_App.GetService("Workflow Process Manager");
                let wfInput = SiebelApp.S_App.NewPropertySet();
                let wfOutput = SiebelApp.S_App.NewPropertySet();

                wfInput.SetProperty("Source", "After config");
                wfInput.SetProperty("ParentOrderId", QuoteId);
                wfInput.SetProperty("ProcessName", "VHA SSJ Get Order Item Details Process WF");
                console.log(wfInput);
                wfOutput = wfBSS.InvokeMethod("RunProcess", wfInput);
                let wfResp = wfOutput.GetChildByType("ResultSet").propArray["Error Message"];
                if (wfResp === "Success") {
                    let cntMSISDN = wfOutput.GetChildByType("ResultSet").GetChild(0).GetChild(0).GetChildCount();
                    for (var e = 0; e <= cntMSISDN - 1; e++) {
                        let sCartItemId = wfOutput.GetChildByType("ResultSet").GetChild(0).GetChild(0).GetChild(e).propArray.SSJCartItemId;
                        let sPackItems = wfOutput.GetChildByType("ResultSet").GetChild(0).GetChild(0).GetChild(e).GetChildByType("ListOfPackItem");

                        if (sPackItems.GetChildCount() > 0) {
                            for (let p = 0; p <= sPackItems.GetChildCount() - 1; p++) {
                                const jsonRoot = scJson.QuoteHeader.RootItem;
                                const tempJsonRoot = sTempscJson.QuoteHeader.RootItem;
                                for (let a = 0; a <= jsonRoot.length - 1; a++) {
                                    let cartId = jsonRoot[a].Id;
                                    if (cartId === sCartItemId) {
                                        let sPackItemField = {
                                            Action: sPackItems.GetChild(p).propArray["ActionCode"],
                                            Name: sPackItems.GetChild(p).propArray["Name"],
                                            Price: sPackItems.GetChild(p).propArray["RecurringCharge"]
                                        };

                                        jsonRoot[a].PackItem.push(sPackItemField);
                                        tempJsonRoot[a].PackItem.push(sPackItemField);
                                    }
                                }
                            }
                        }
                    }
                }
            }
            //Marvin: Added to navigate user out of SSJ Calculator View
            function fnExitSsjPage(trigtype) {
                let wfBSS = SiebelApp.S_App.GetService("Workflow Process Manager");
                let wfInput = SiebelApp.S_App.NewPropertySet();
                let wfOutput = SiebelApp.S_App.NewPropertySet();
                let sOrderRowId = SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Parent Order Form Applet").GetBusComp().GetFieldValue("Id");

                wfInput.SetProperty("Object Id", sOrderRowId);
                wfInput.SetProperty("sType", trigtype);
                wfInput.SetProperty("ProcessName", "VHA SSJ Update Header Status");
                wfOutput = wfBSS.InvokeMethod("RunProcess", wfInput);
            }
            //Marvin: Created for Line Order create and Update
            function CreateLineItem(requestType, requestId) {
                let SiebMsg = SiebelApp.S_App.NewPropertySet();
                let Item1 = SiebelApp.S_App.NewPropertySet();
                let ListOfItem = "";
                let sRoot = "RootItem";
                let sItem = "Item";
                let ListOfRootItem = SiebelApp.S_App.NewPropertySet();
                let ListOfAttr = SiebelApp.S_App.NewPropertySet();
                let Attr = SiebelApp.S_App.NewPropertySet();
                let Header = SiebelApp.S_App.NewPropertySet();
                let ListOfHeader = SiebelApp.S_App.NewPropertySet();

                let wfBSS = SiebelApp.S_App.GetService("Workflow Process Manager");
                let wfInput = SiebelApp.S_App.NewPropertySet();
                let wfOutput = SiebelApp.S_App.NewPropertySet();
                let createLine = "N";

                SiebMsg.SetType("SiebelMessage");
                ListOfHeader.SetType("ListOfVHA Sales Calculator IO");
                Header.SetType("Header");
                ListOfRootItem.SetType("ListOfRootItem");

                SiebMsg.SetProperty("IntObjectName", "VHA Sales Calculator IO");
                SiebMsg.SetProperty("IntObjectFormat", "Siebel Hierarchical");
                SiebMsg.SetProperty("MessageId", "4-1CR1IU");
                SiebMsg.SetProperty("MessageType", "Integration Object");

                Header.SetProperty("QuoteId", TheApplication().GetProfileAttr("SSJParentOrderId"));
                //Header.SetProperty("QuoteNo",scJson.QuoteHeader.QuoteNumber);
                Header.SetProperty("CostPerMonth", scJson.QuoteHeader.CostPerMonth);
                Header.SetProperty("OneTimeCost", scJson.QuoteHeader.OneTimeCost);
                Header.SetProperty("Prepayment", "");

                let existHeader = "";

                //if(requestType === "Existing")
                //{
                if (scJson.QuoteHeader.ExistingServices[0]) {
                    for (let i = 0; i <= scJson.QuoteHeader.ExistingServices[0].length - 1; i++) {
                        if (existHeader = scJson.QuoteHeader.ExistingServices[0][i].update) {
                            if (!scJson.QuoteHeader.ExistingServices[0][i].update.Proposition) {
                                existHeader = scJson.QuoteHeader.ExistingServices[0][i].update[0];
                            } else {
                                existHeader = scJson.QuoteHeader.ExistingServices[0][i].update;
                            }
                            createLine = "Y";
                            window[sRoot + i] = SiebelApp.S_App.NewPropertySet();
                            window[sRoot + i].SetType("RootItem");
                            window[sRoot + i].SetProperty("Proposition", existHeader.Proposition);
                            window[sRoot + i].SetProperty("PropSAMId", existHeader.PropSAMId);
                            window[sRoot + i].SetProperty("SrvType", existHeader.SrvType);
                            window[sRoot + i].SetProperty("Id", scJson.QuoteHeader.ExistingServices[0][i].MSISDN);
                            window[sRoot + i].SetProperty("Service", "");
                            window[sRoot + i].SetProperty("SrvPerMth", existHeader.SrvPerMth);
                            window[sRoot + i].SetProperty("AssetId", scJson.QuoteHeader.ExistingServices[0][i].AssetId);
                            window[sRoot + i].SetProperty("IntegrationId", scJson.QuoteHeader.ExistingServices[0][i].AssetIntegId); //map missing
                            window[sRoot + i].SetProperty("Promo", existHeader.Promo);
                            window[sRoot + i].SetProperty("UpgradeOverrideReason", (existHeader.UpgradeEligibilityReason) ? existHeader.UpgradeEligibilityReason : "");
                            //Marvin: Added for Device Care
                            window[sRoot + i].SetProperty("DeviceCare", "");
                            if ((existHeader.DeviceItem) || (existHeader.SecondaryItem) || (existHeader.TabletItem)) {

                                if (existHeader.DeviceItem.length > 0) {
                                    for (let a = 0; a <= existHeader.DeviceItem.length - 1; a++) {
                                        if (existHeader.DeviceItem[a].Insurance) {
                                            window[sRoot + i].SetProperty("DeviceCare", existHeader.DeviceItem[a].Insurance);
                                            //ecDvcCare = existHeader.DeviceItem[a].Insurance;
                                            a = existHeader.DeviceItem.length;
                                        }
                                    }
                                }
                                if (existHeader.TabletItem.length > 0) {
                                    for (let a = 0; a <= existHeader.TabletItem.length - 1; a++) {
                                        if (existHeader.TabletItem[a].Insurance) {
                                            window[sRoot + i].SetProperty("DeviceCare", existHeader.TabletItem[a].Insurance);
                                            //ecTabCare = existHeader.TabletItem[a].Insurance;
                                            a = existHeader.TabletItem.length;
                                        }
                                    }
                                }
                                if (existHeader.SecondaryItem.length > 0) {
                                    for (let a = 0; a <= existHeader.SecondaryItem.length - 1; a++) {
                                        if (existHeader.SecondaryItem[a].Insurance) {
                                            window[sRoot + i].SetProperty("DeviceCare", existHeader.SecondaryItem[a].Insurance);
                                            //ecSecCare = existHeader.SecondaryItem[a].Insurance;
                                            a = existHeader.SecondaryItem.length;
                                        }
                                    }
                                }
                                //window[sRoot + i].SetProperty("DeviceCare",(ecDvcCare !== null ? ecDvcCare : ecTabCare !== null ? ecTabCare : ecSecCare !== null ? ecSecCare : ""));
                            }

                            ListOfItem = SiebelApp.S_App.NewPropertySet();
                            ListOfItem.SetType("ListOfItem");

                            if (existHeader.plan !== "") {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("Name", existHeader.plan.Name);
                                window[sItem + i].SetProperty("Type", existHeader.plan.Type);
                                window[sItem + i].SetProperty("Action", existHeader.plan.Action);
                                window[sItem + i].SetProperty("Code", existHeader.plan.Code);
                                window[sItem + i].SetProperty("ProdIntegrationId", "");
                                window[sItem + i].SetProperty("Price", existHeader.plan.Price);
                                window[sItem + i].SetProperty("Descr", existHeader.plan.Descr);

                                ListOfItem.AddChild(window[sItem + i]);
                            }
                            if (existHeader.DeviceItem.length > 0) {
                                for (let a = 0; a <= existHeader.DeviceItem.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", "GPP Device Contract");
                                    window[sItem + i].SetProperty("Type", existHeader.DeviceItem[a].Type);
                                    window[sItem + i].SetProperty("Action", existHeader.DeviceItem[a].Action);
                                    window[sItem + i].SetProperty("Insurance", existHeader.DeviceItem[a].Insurance);
                                    window[sItem + i].SetProperty("ProdIntegrationId", "");
                                    window[sItem + i].SetProperty("InsPri", existHeader.DeviceItem[a].InsPri);
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    let sDeviceName = existHeader.DeviceItem[a].UI__Source_Product_Name + ", " + existHeader.DeviceItem[a].UI__Color + ", " + existHeader.DeviceItem[a].UI__Capacity;
                                    const sDevArray = {
                                        "Additional Info": "",
                                        Category: "Device",
                                        "IMEI/Serial Number": "",
                                        "Item Code": existHeader.DeviceItem[a].Item__Code,
                                        "Item Name": sDeviceName,
                                        "Contract Amount": "",
                                        "Monthly Repayment": "",
                                        "Original Order Number": "",
                                        "Original Purchase Date": "",
                                        "Prepayment Amount": "",
                                        "Term": "",
                                        "Term Override": ""
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                }
                                window[sItem + i].AddChild(ListOfAttr);
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                            if (existHeader.DeviceItem.length > 0) {
                                for (let a = 0; a <= existHeader.DeviceItem.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", "Device-Siebel Only");
                                    window[sItem + i].SetProperty("Action", "Add");
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    let sDeviceName = existHeader.DeviceItem[a].UI__Source_Product_Name + ", " + existHeader.DeviceItem[a].UI__Color + ", " + existHeader.DeviceItem[a].UI__Capacity;
                                    const sDevArray = {
                                        "Device Code": existHeader.DeviceItem[a].Item__Code,
                                        "Device Name": sDeviceName
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                }
                                window[sItem + i].AddChild(ListOfAttr);
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                            //Added for Device Care
                            if (existHeader.DeviceItem.length > 0) {
                                for (let a = 0; a <= existHeader.DeviceItem.length - 1; a++) {
                                    if (existHeader.DeviceItem[a].Insurance) {
                                        window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                        window[sItem + i].SetType("Item");
                                        window[sItem + i].SetProperty("Name", existHeader.DeviceItem[a].Insurance);
                                        window[sItem + i].SetProperty("Action", "Add");
                                        window[sItem + i].SetProperty("Type", "Insurance");
                                        window[sItem + i].SetProperty("Insurance", "");
                                        window[sItem + i].SetProperty("ProdIntegrationId", "");
                                        window[sItem + i].SetProperty("InsPri", "");
                                        window[sItem + i].SetProperty("GroupId", a);
                                        ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                        ListOfAttr.SetType("ListOfAttr");
                                        let sDeviceName = existHeader.DeviceItem[a].UI__Source_Product_Name + ", " + existHeader.DeviceItem[a].UI__Color + ", " + existHeader.DeviceItem[a].UI__Capacity;
                                        const sDevArray = {
                                            "Handset IMEI": "",
                                            "Item Name": sDeviceName
                                        };
                                        Object.entries(sDevArray).forEach(([key, value]) => {
                                            Attr = SiebelApp.S_App.NewPropertySet();
                                            Attr.SetType("Attr");
                                            Attr.SetProperty("Name", key);
                                            Attr.SetProperty("Value", value);
                                            ListOfAttr.AddChild(Attr);
                                        });
                                        window[sItem + i].AddChild(ListOfAttr);
                                        ListOfItem.AddChild(window[sItem + i]);
                                    }
                                }
                            }
                            if (existHeader.PayoutDevice.length > 0) {
                                for (let a = 0; a <= existHeader.PayoutDevice.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", existHeader.PayoutDevice[a].ModelName);
                                    window[sItem + i].SetProperty("Action", "Delete");
                                    window[sItem + i].SetProperty("ProdIntegrationId", existHeader.PayoutDevice[a].Devicecode);
                                }
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                            if (existHeader.TabletItem.length > 0) {
                                for (let a = 0; a <= existHeader.TabletItem.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", "GPP Device Contract");
                                    window[sItem + i].SetProperty("Type", existHeader.TabletItem[a].Type);
                                    window[sItem + i].SetProperty("Action", existHeader.TabletItem[a].Action);
                                    window[sItem + i].SetProperty("Insurance", existHeader.TabletItem[a].Insurance);
                                    window[sItem + i].SetProperty("ProdIntegrationId", "");
                                    window[sItem + i].SetProperty("InsPri", existHeader.TabletItem[a].InsPri);
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    let sDeviceName = existHeader.TabletItem[a].UI__Source_Product_Name + ", " + existHeader.TabletItem[a].UI__Color + ", " + existHeader.TabletItem[a].UI__Capacity;
                                    const sDevArray = {
                                        "Additional Info": "",
                                        Category: "Device",
                                        "IMEI/Serial Number": "",
                                        "Item Code": existHeader.TabletItem[a].Item__Code,
                                        "Item Name": sDeviceName,
                                        "Contract Amount": "",
                                        "Monthly Repayment": "",
                                        "Original Order Number": "",
                                        "Original Purchase Date": "",
                                        "Prepayment Amount": "",
                                        "Term": "",
                                        "Term Override": ""
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                }
                                window[sItem + i].AddChild(ListOfAttr);
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                            if (existHeader.TabletItem.length > 0) {
                                for (let a = 0; a <= existHeader.TabletItem.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", "Device-Siebel Only");
                                    window[sItem + i].SetProperty("Action", "Add");
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    let sDeviceName = existHeader.TabletItem[a].UI__Source_Product_Name + ", " + existHeader.TabletItem[a].UI__Color + ", " + existHeader.TabletItem[a].UI__Capacity;
                                    const sDevArray = {
                                        "Device Code": existHeader.TabletItem[a].Item__Code,
                                        "Device Name": sDeviceName
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                }
                                window[sItem + i].AddChild(ListOfAttr);
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                            //Added for Device Care
                            if (existHeader.TabletItem.length > 0) {
                                for (let a = 0; a <= existHeader.TabletItem.length - 1; a++) {
                                    if (existHeader.TabletItem[a].Insurance) {
                                        window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                        window[sItem + i].SetType("Item");
                                        window[sItem + i].SetProperty("Name", existHeader.TabletItem[a].Insurance);
                                        window[sItem + i].SetProperty("Action", "Add");
                                        window[sItem + i].SetProperty("Type", "Insurance");
                                        window[sItem + i].SetProperty("Insurance", "");
                                        window[sItem + i].SetProperty("ProdIntegrationId", "");
                                        window[sItem + i].SetProperty("InsPri", "");
                                        window[sItem + i].SetProperty("GroupId", a);
                                        ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                        ListOfAttr.SetType("ListOfAttr");
                                        let sDeviceName = existHeader.TabletItem[a].UI__Source_Product_Name + ", " + existHeader.TabletItem[a].UI__Color + ", " + existHeader.TabletItem[a].UI__Capacity;
                                        const sDevArray = {
                                            "Handset IMEI": "",
                                            "Item Name": sDeviceName
                                        };
                                        Object.entries(sDevArray).forEach(([key, value]) => {
                                            Attr = SiebelApp.S_App.NewPropertySet();
                                            Attr.SetType("Attr");
                                            Attr.SetProperty("Name", key);
                                            Attr.SetProperty("Value", value);
                                            ListOfAttr.AddChild(Attr);
                                        });
                                        window[sItem + i].AddChild(ListOfAttr);
                                        ListOfItem.AddChild(window[sItem + i]);
                                    }
                                }
                            }
                            if (existHeader.SecondaryItem.length > 0) {
                                for (let a = 0; a <= existHeader.SecondaryItem.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("GroupId", a);
                                    window[sItem + i].SetProperty("Name", "Accessory");
                                    window[sItem + i].SetProperty("Type", existHeader.SecondaryItem[a].Type);
                                    window[sItem + i].SetProperty("Action", existHeader.SecondaryItem[a].Action);
                                    window[sItem + i].SetProperty("Insurance", existHeader.SecondaryItem[a].Insurance);
                                    window[sItem + i].SetProperty("ProdIntegrationId", existHeader.SecondaryItem[a].ProdIntegrationId);
                                    window[sItem + i].SetProperty("InsPri", existHeader.SecondaryItem[a].InsPri);
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    const sDevArray = {
                                        "Category": "Secondary Device",
                                        "Prepayment Amount": "0.00",
                                        "Accessory Name": existHeader.SecondaryItem[a].Item__Name,
                                        "Accessory Code": existHeader.SecondaryItem[a].Wearble__Code,
                                        "Accessory RRP Exc GST": "",
                                        "Accessory RRP Inc GST": existHeader.SecondaryItem[a].RRP__Inc__GST
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                }
                                window[sItem + i].AddChild(ListOfAttr);
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                            //Secondary Device Care
                            if (existHeader.SecondaryItem.length > 0) {
                                for (let a = 0; a <= existHeader.SecondaryItem.length - 1; a++) {
                                    if (existHeader.SecondaryItem[a].Insurance) {
                                        window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                        window[sItem + i].SetType("Item");
                                        window[sItem + i].SetProperty("Name", existHeader.SecondaryItem[a].Insurance);
                                        window[sItem + i].SetProperty("Action", "Add");
                                        window[sItem + i].SetProperty("Type", "Insurance");
                                        window[sItem + i].SetProperty("Insurance", "");
                                        window[sItem + i].SetProperty("ProdIntegrationId", "");
                                        window[sItem + i].SetProperty("InsPri", "");
                                        window[sItem + i].SetProperty("GroupId", a);
                                        ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                        ListOfAttr.SetType("ListOfAttr");
                                        let sDeviceName = existHeader.SecondaryItem[a].UI__Source_Product_Name + ", " + existHeader.SecondaryItem[a].UI__Color + ", " + existHeader.SecondaryItem[a].UI__Capacity;
                                        const sDevArray = {
                                            "Handset IMEI": "",
                                            "Item Name": sDeviceName
                                        };
                                        Object.entries(sDevArray).forEach(([key, value]) => {
                                            Attr = SiebelApp.S_App.NewPropertySet();
                                            Attr.SetType("Attr");
                                            Attr.SetProperty("Name", key);
                                            Attr.SetProperty("Value", value);
                                            ListOfAttr.AddChild(Attr);
                                        });
                                        window[sItem + i].AddChild(ListOfAttr);
                                        ListOfItem.AddChild(window[sItem + i]);
                                    }
                                }
                            }
                            if (existHeader.SecondaryItem.length > 0) {
                                for (let a = 0; a <= existHeader.SecondaryItem.length - 1; a++) {
                                    if (existHeader.SecondaryItem[a].Insurance) {
                                        window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                        window[sItem + i].SetType("Item");
                                        window[sItem + i].SetProperty("GroupId", a);
                                        window[sItem + i].SetProperty("Name", "Accessory");
                                        window[sItem + i].SetProperty("Type", existHeader.SecondaryItem[a].Type);
                                        window[sItem + i].SetProperty("Action", existHeader.SecondaryItem[a].Action);
                                        window[sItem + i].SetProperty("Insurance", "");
                                        window[sItem + i].SetProperty("RemTerm", "");
                                        window[sItem + i].SetProperty("InsPri", "0.00");
                                        window[sItem + i].SetProperty("DeviceCare", existHeader.SecondaryItem[a].Insurance);
                                        ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                        ListOfAttr.SetType("ListOfAttr");
                                        const sDevArray = {
                                            "Category": "Secondary Device",
                                            "Prepayment Amount": "0.00",
                                            "Accessory Name": existHeader.SecondaryItem[a].Item__Name,
                                            "Accessory Code": existHeader.SecondaryItem[a].Wearble__Code,
                                            "Accessory RRP Exc GST": "",
                                            "Accessory RRP Inc GST": existHeader.SecondaryItem[a].RRP__Inc__GST
                                        };
                                        Object.entries(sDevArray).forEach(([key, value]) => {
                                            Attr = SiebelApp.S_App.NewPropertySet();
                                            Attr.SetType("Attr");
                                            Attr.SetProperty("Name", key);
                                            Attr.SetProperty("Value", value);
                                            ListOfAttr.AddChild(Attr);
                                        });
                                        window[sItem + i].AddChild(ListOfAttr);
                                        ListOfItem.AddChild(window[sItem + i]);
                                    }
                                }
                            } //Device Care End
                            if (existHeader.SecondaryItem.length > 0) {
                                for (let a = 0; a <= existHeader.SecondaryItem.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("GroupId", a);
                                    window[sItem + i].SetProperty("Name", "APP Contract");
                                    window[sItem + i].SetProperty("Type", existHeader.SecondaryItem[a].Type);
                                    window[sItem + i].SetProperty("Action", existHeader.SecondaryItem[a].Action);
                                    window[sItem + i].SetProperty("Insurance", existHeader.SecondaryItem[a].Insurance);
                                    window[sItem + i].SetProperty("ProdIntegrationId", existHeader.SecondaryItem[a].ProdIntegrationId);
                                    window[sItem + i].SetProperty("InsPri", existHeader.SecondaryItem[a].InsPri);
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    const sDevArray = {
                                        "Category": "Secondary Device",
                                        "Contract Amount": existHeader.SecondaryItem[a].RRP__Inc__GST,
                                        "Contract Amount Override": 0,
                                        "Contract Start Date": "",
                                        "Contract End Date": "",
                                        "IMEI": "",
                                        "Monthly Repayment": "",
                                        "Number of Accessories": 1,
                                        "Prepayment Amount": "0.0",
                                        "Term": "12",
                                        "Term Override": "-",
                                        "Total Accessories RRP Inc GST": existHeader.SecondaryItem[a].RRP__Inc__GST
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                }
                                window[sItem + i].AddChild(ListOfAttr);
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                            if (existHeader.SecondaryItem.length > 0) {
                                for (let a = 0; a <= existHeader.SecondaryItem.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("GroupId", a);
                                    window[sItem + i].SetProperty("Name", "Multi Device Subscription SPID");
                                    window[sItem + i].SetProperty("Type", existHeader.SecondaryItem[a].Type);
                                    window[sItem + i].SetProperty("Action", existHeader.SecondaryItem[a].Action);
                                    window[sItem + i].SetProperty("Insurance", existHeader.SecondaryItem[a].Insurance);
                                    window[sItem + i].SetProperty("ProdIntegrationId", existHeader.SecondaryItem[a].ProdIntegrationId);
                                    window[sItem + i].SetProperty("InsPri", existHeader.SecondaryItem[a].InsPri);
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    const sDevArray = {
                                        "EID": "",
                                        "IMEI": "",
                                        "SKU": existHeader.SecondaryItem[a].Wearble__Code,
                                        "SPID": 992555001
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                }
                                window[sItem + i].AddChild(ListOfAttr);
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                            if (existHeader.AccItem.length > 0) {
                                for (let a = 0; a <= existHeader.AccItem.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", "Accessory");
                                    window[sItem + i].SetProperty("Group Id", a);
                                    window[sItem + i].SetProperty("Type", existHeader.AccItem[a].Type);
                                    window[sItem + i].SetProperty("Action", existHeader.AccItem[a].Action);
                                    window[sItem + i].SetProperty("Insurance", "");
                                    window[sItem + i].SetProperty("ProdIntegrationId", "");
                                    window[sItem + i].SetProperty("InsPri", "");
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    const sDevArray = {
                                        "Category": existHeader.AccItem[a].Category,
                                        "Prepayment Amount": existHeader.AccItem[a].Prepayment__Amount,
                                        "Accessory Name": existHeader.AccItem[a].Accessory__Name,
                                        "Accessory Code": existHeader.AccItem[a].Accessory__Code,
                                        "Accessory RRP Exc GST": existHeader.AccItem[a].Accessory__RRP__Exc__GST,
                                        "Accessory RRP Inc GST": existHeader.AccItem[a].Accessory__RRP__Inc__GST
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                    window[sItem + i].AddChild(ListOfAttr);
                                    ListOfItem.AddChild(window[sItem + i]);
                                }
                            }
                            if (existHeader.AccItem.length > 0) {
                                for (let a = 0; a <= existHeader.AccItem.length - 1; a++) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", "APP Contract");
                                    window[sItem + i].SetProperty("Group Id", a);
                                    window[sItem + i].SetProperty("Type", existHeader.AccItem[a].Type);
                                    window[sItem + i].SetProperty("Action", existHeader.AccItem[a].Action);
                                    window[sItem + i].SetProperty("Insurance", "");
                                    window[sItem + i].SetProperty("ProdIntegrationId", "");
                                    window[sItem + i].SetProperty("InsPri", "");
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    const sDevArray = {
                                        "Category": "Accessory",
                                        "Contract Amount": existHeader.AccItem[a].Accessory__RRP__Inc__GST,
                                        "Contract Amount Override": 0,
                                        "Contract Start Date": "",
                                        "Contract End Date": "",
                                        "IMEI": "",
                                        "Monthly Repayment": "",
                                        "Number of Accessories": 1,
                                        "Prepayment Amount": existHeader.AccItem[a].Prepayment__Amount,
                                        "Term": "12",
                                        "Term Override": "-",
                                        "Total Accessories RRP Inc GST": existHeader.AccItem[a].Accessory__RRP__Inc__GST
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                    window[sItem + i].AddChild(ListOfAttr);
                                    ListOfItem.AddChild(window[sItem + i]);
                                }
                            }
                            window[sRoot + i].AddChild(ListOfItem);
                            ListOfRootItem.AddChild(window[sRoot + i]);
                        }
                    }
                }
                /*}
                else{*/
                if (scJson.QuoteHeader.RootItem) {
                    createLine = "Y";
                    for (let i = 0; i <= scJson.QuoteHeader.RootItem.length - 1; i++) {
                        window[sRoot + i] = SiebelApp.S_App.NewPropertySet();
                        window[sRoot + i].SetType("RootItem");
                        if (scJson.QuoteHeader.RootItem[i].FixedPlanItem.Name !== undefined) {
                            window[sRoot + i].SetProperty("Proposition", scJson.QuoteHeader.RootItem[i].FixedProposition);
                            window[sRoot + i].SetProperty("PropSAMId", scJson.QuoteHeader.RootItem[i].FixedPropSAMId);
                            if (scJson.QuoteHeader.RootItem[i].FixedmodemItem.length) {
                                window[sRoot + i].SetProperty("FixedDeviceName", scJson.QuoteHeader.RootItem[i].FixedmodemItem[0].FixedModem__Name);
                                window[sRoot + i].SetProperty("FixedDeviceCode", scJson.QuoteHeader.RootItem[i].FixedmodemItem[0].FixedModem__Code);
                            }
                        } else {
                            window[sRoot + i].SetProperty("Proposition", scJson.QuoteHeader.RootItem[i].Proposition);
                            window[sRoot + i].SetProperty("PropSAMId", scJson.QuoteHeader.RootItem[i].PropSAMId);
                            window[sRoot + i].SetProperty("SrvPerMth", scJson.QuoteHeader.RootItem[i].SrvPerMth);
                        }
                        window[sRoot + i].SetProperty("Service", scJson.QuoteHeader.RootItem[i].Service);
                        window[sRoot + i].SetProperty("SrvType", scJson.QuoteHeader.RootItem[i].SrvType);
                        window[sRoot + i].SetProperty("Id", scJson.QuoteHeader.RootItem[i].Id);
                        window[sRoot + i].SetProperty("AssetId", scJson.QuoteHeader.RootItem[i].AssetId);
                        window[sRoot + i].SetProperty("IntegrationId", ""); //map missing
                        window[sRoot + i].SetProperty("Promo", scJson.QuoteHeader.RootItem[i].Promo);
                        //Marvin: Added for Device Care
                        window[sRoot + i].SetProperty("DeviceCare", "");
                        if ((scJson.QuoteHeader.RootItem[i].DeviceItem) || (scJson.QuoteHeader.RootItem[i].SecondaryItem) || (scJson.QuoteHeader.RootItem[i].TabletItem)) {

                            if (scJson.QuoteHeader.RootItem[i].DeviceItem.length > 0) {
                                for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].DeviceItem.length - 1; a++) {
                                    if (scJson.QuoteHeader.RootItem[i].DeviceItem[a].Insurance) {
                                        window[sRoot + i].SetProperty("DeviceCare", scJson.QuoteHeader.RootItem[i].DeviceItem[a].Insurance);
                                        //ncDvcCare = scJson.QuoteHeader.RootItem[i].DeviceItem[a].Insurance;
                                        a = scJson.QuoteHeader.RootItem[i].DeviceItem.length;
                                    }
                                }
                            }
                            if (scJson.QuoteHeader.RootItem[i].TabletItem.length > 0) {
                                for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].TabletItem.length - 1; a++) {
                                    if (scJson.QuoteHeader.RootItem[i].TabletItem[a].Insurance) {
                                        window[sRoot + i].SetProperty("DeviceCare", scJson.QuoteHeader.RootItem[i].TabletItem[a].Insurance);
                                        //ncTabCare = scJson.QuoteHeader.RootItem[i].DeviceItem[a].Insurance;
                                        a = scJson.QuoteHeader.RootItem[i].TabletItem.length;
                                    }
                                }
                            }
                            if (scJson.QuoteHeader.RootItem[i].SecondaryItem.length > 0) {
                                for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].SecondaryItem.length - 1; a++) {
                                    if (scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance) {
                                        window[sRoot + i].SetProperty("DeviceCare", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance);
                                        //ncSecCare = scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance;
                                        a = scJson.QuoteHeader.RootItem[i].SecondaryItem.length;
                                    }
                                }
                            }
                            //window[sRoot + i].SetProperty("DeviceCare",(ncDvcCare !== null ? ncDvcCare : ncTabCare !== null ? ncTabCare : ncSecCare !== null ? ncSecCare : ""));
                        }

                        ListOfItem = SiebelApp.S_App.NewPropertySet();
                        ListOfItem.SetType("ListOfItem");

                        if (scJson.QuoteHeader.RootItem[i].PlanItem.Name !== undefined || scJson.QuoteHeader.RootItem[i].FixedPlanItem.Name !== undefined) {
                            let planLine = "";
                            if (scJson.QuoteHeader.RootItem[i].FixedPlanItem.Name !== undefined) {
                                planLine = scJson.QuoteHeader.RootItem[i].FixedPlanItem;
                            } else {
                                planLine = scJson.QuoteHeader.RootItem[i].PlanItem;
                            }
                            window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                            window[sItem + i].SetType("Item");
                            window[sItem + i].SetProperty("Name", planLine.Name);
                            window[sItem + i].SetProperty("Type", planLine.Type);
                            window[sItem + i].SetProperty("Action", planLine.Action);
                            window[sItem + i].SetProperty("Code", planLine.Code);
                            window[sItem + i].SetProperty("ProdIntegrationId", "");
                            window[sItem + i].SetProperty("Price", planLine.Price);
                            window[sItem + i].SetProperty("Descr", planLine.Descr);

                            if (scJson.QuoteHeader.RootItem[i].FixedPlanItem.Name !== undefined) {
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                const sDevArray = {
                                    "NBN Speed": "12/1"
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                                window[sItem + i].AddChild(ListOfAttr);
                            }
                            ListOfItem.AddChild(window[sItem + i]);
                        }
                        if (scJson.QuoteHeader.RootItem[i].DeviceItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].DeviceItem.length - 1; a++) {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("Name", "GPP Device Contract");
                                window[sItem + i].SetProperty("Type", scJson.QuoteHeader.RootItem[i].DeviceItem[a].Type);
                                window[sItem + i].SetProperty("Action", scJson.QuoteHeader.RootItem[i].DeviceItem[a].Action);
                                window[sItem + i].SetProperty("Insurance", scJson.QuoteHeader.RootItem[i].DeviceItem[a].Insurance);
                                window[sItem + i].SetProperty("ProdIntegrationId", "");
                                window[sItem + i].SetProperty("InsPri", scJson.QuoteHeader.RootItem[i].DeviceItem[a].InsPri);
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                let sDeviceName = scJson.QuoteHeader.RootItem[i].DeviceItem[a].UI__Source_Product_Name + ", " + scJson.QuoteHeader.RootItem[i].DeviceItem[a].UI__Color + ", " + scJson.QuoteHeader.RootItem[i].DeviceItem[a].UI__Capacity;
                                const sDevArray = {
                                    "Additional Info": "",
                                    "Category": "Device",
                                    "IMEI/Serial Number": "",
                                    "Item Code": scJson.QuoteHeader.RootItem[i].DeviceItem[a].Item__Code,
                                    "Item Name": sDeviceName,
                                    "Contract Amount": "",
                                    "Monthly Repayment": "",
                                    "Original Order Number": "",
                                    "Original Purchase Date": "",
                                    "Prepayment Amount": "",
                                    "Term": "",
                                    "Term Override": ""
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                            }
                            window[sItem + i].AddChild(ListOfAttr);
                            ListOfItem.AddChild(window[sItem + i]);
                        }
                        if (scJson.QuoteHeader.RootItem[i].DeviceItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].DeviceItem.length - 1; a++) {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("Name", "Device-Siebel Only");
                                window[sItem + i].SetProperty("Action", "Add");
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                let sDeviceName = scJson.QuoteHeader.RootItem[i].DeviceItem[a].UI__Source_Product_Name + ", " + scJson.QuoteHeader.RootItem[i].DeviceItem[a].UI__Color + ", " + scJson.QuoteHeader.RootItem[i].DeviceItem[a].UI__Capacity;
                                const sDevArray = {
                                    "Device Code": scJson.QuoteHeader.RootItem[i].DeviceItem[a].Item__Code,
                                    "Device Name": sDeviceName
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                            }
                            window[sItem + i].AddChild(ListOfAttr);
                            ListOfItem.AddChild(window[sItem + i]);
                        }
                        //Added for Device Care
                        if (scJson.QuoteHeader.RootItem[i].DeviceItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].DeviceItem.length - 1; a++) {
                                if (scJson.QuoteHeader.RootItem[i].DeviceItem[a].Insurance) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", scJson.QuoteHeader.RootItem[i].DeviceItem[a].Insurance);
                                    window[sItem + i].SetProperty("Action", "Add");
                                    window[sItem + i].SetProperty("Type", "Insurance");
                                    window[sItem + i].SetProperty("Insurance", "");
                                    window[sItem + i].SetProperty("ProdIntegrationId", "");
                                    window[sItem + i].SetProperty("InsPri", "");
                                    window[sItem + i].SetProperty("GroupId", a);
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    let sDeviceName = scJson.QuoteHeader.RootItem[i].DeviceItem[a].UI__Source_Product_Name + ", " + scJson.QuoteHeader.RootItem[i].DeviceItem[a].UI__Color + ", " + scJson.QuoteHeader.RootItem[i].DeviceItem[a].UI__Capacity;
                                    const sDevArray = {
                                        "Handset IMEI": "",
                                        "Item Name": sDeviceName
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                    window[sItem + i].AddChild(ListOfAttr);
                                    ListOfItem.AddChild(window[sItem + i]);
                                }
                            }
                        }
                        if (scJson.QuoteHeader.RootItem[i].TabletItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].TabletItem.length - 1; a++) {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("Name", "GPP Device Contract");
                                window[sItem + i].SetProperty("Type", scJson.QuoteHeader.RootItem[i].TabletItem[a].Type);
                                window[sItem + i].SetProperty("Action", scJson.QuoteHeader.RootItem[i].TabletItem[a].Action);
                                window[sItem + i].SetProperty("Insurance", scJson.QuoteHeader.RootItem[i].TabletItem[a].Insurance);
                                window[sItem + i].SetProperty("ProdIntegrationId", "");
                                window[sItem + i].SetProperty("InsPri", scJson.QuoteHeader.RootItem[i].TabletItem[a].InsPri);
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                let sDeviceName = scJson.QuoteHeader.RootItem[i].TabletItem[a].UI__Source_Product_Name + ", " + scJson.QuoteHeader.RootItem[i].TabletItem[a].UI__Color + ", " + scJson.QuoteHeader.RootItem[i].TabletItem[a].UI__Capacity;
                                const sDevArray = {
                                    "Additional Info": "",
                                    "Category": "Device",
                                    "IMEI/Serial Number": "",
                                    "Item Code": scJson.QuoteHeader.RootItem[i].TabletItem[a].Item__Code,
                                    "Item Name": sDeviceName,
                                    "Contract Amount": "",
                                    "Monthly Repayment": "",
                                    "Original Order Number": "",
                                    "Original Purchase Date": "",
                                    "Prepayment Amount": "",
                                    "Term": "",
                                    "Term Override": ""
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                            }
                            window[sItem + i].AddChild(ListOfAttr);
                            ListOfItem.AddChild(window[sItem + i]);
                        }
                        if (scJson.QuoteHeader.RootItem[i].TabletItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].TabletItem.length - 1; a++) {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("Name", "Device-Siebel Only");
                                window[sItem + i].SetProperty("Action", "Add");
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                let sDeviceName = scJson.QuoteHeader.RootItem[i].TabletItem[a].UI__Source_Product_Name + ", " + scJson.QuoteHeader.RootItem[i].TabletItem[a].UI__Color + ", " + scJson.QuoteHeader.RootItem[i].TabletItem[a].UI__Capacity;
                                const sDevArray = {
                                    "Device Code": scJson.QuoteHeader.RootItem[i].TabletItem[a].Item__Code,
                                    "Device Name": sDeviceName
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                            }
                            window[sItem + i].AddChild(ListOfAttr);
                            ListOfItem.AddChild(window[sItem + i]);
                        }
                        //Added for Device Care
                        if (scJson.QuoteHeader.RootItem[i].TabletItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].TabletItem.length - 1; a++) {
                                if (scJson.QuoteHeader.RootItem[i].TabletItem[a].Insurance) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", scJson.QuoteHeader.RootItem[i].TabletItem[a].Insurance);
                                    window[sItem + i].SetProperty("Action", "Add");
                                    window[sItem + i].SetProperty("Type", "Insurance");
                                    window[sItem + i].SetProperty("Insurance", "");
                                    window[sItem + i].SetProperty("ProdIntegrationId", "");
                                    window[sItem + i].SetProperty("InsPri", "");
                                    window[sItem + i].SetProperty("GroupId", a);
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    let sDeviceName = scJson.QuoteHeader.RootItem[i].TabletItem[a].UI__Source_Product_Name + ", " + scJson.QuoteHeader.RootItem[i].TabletItem[a].UI__Color + ", " + scJson.QuoteHeader.RootItem[i].TabletItem[a].UI__Capacity;
                                    const sDevArray = {
                                        "Handset IMEI": "",
                                        "Item Name": sDeviceName
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                    window[sItem + i].AddChild(ListOfAttr);
                                    ListOfItem.AddChild(window[sItem + i]);
                                }
                            }
                        }
                        if (scJson.QuoteHeader.RootItem[i].SecondaryItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].SecondaryItem.length - 1; a++) {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("GroupId", a);
                                window[sItem + i].SetProperty("Name", "Accessory");
                                window[sItem + i].SetProperty("Type", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Type);
                                window[sItem + i].SetProperty("Action", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Action);
                                window[sItem + i].SetProperty("Insurance", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance);
                                window[sItem + i].SetProperty("ProdIntegrationId", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].ProdIntegrationId);
                                window[sItem + i].SetProperty("InsPri", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].InsPri);
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                const sDevArray = {
                                    "Category": "Secondary Device",
                                    "Prepayment Amount": "0.00",
                                    "Accessory Name": scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Item__Name,
                                    "Accessory Code": scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Wearble__Code,
                                    "Accessory RRP Exc GST": "",
                                    "Accessory RRP Inc GST": scJson.QuoteHeader.RootItem[i].SecondaryItem[a].RRP__Inc__GST
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                            }
                            window[sItem + i].AddChild(ListOfAttr);
                            ListOfItem.AddChild(window[sItem + i]);
                        }
                        //Secondary Device Care
                        if (scJson.QuoteHeader.RootItem[i].SecondaryItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].SecondaryItem.length - 1; a++) {
                                if (scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("Name", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance);
                                    window[sItem + i].SetProperty("Action", "Add");
                                    window[sItem + i].SetProperty("Type", "Insurance");
                                    window[sItem + i].SetProperty("Insurance", "");
                                    window[sItem + i].SetProperty("ProdIntegrationId", "");
                                    window[sItem + i].SetProperty("InsPri", "");
                                    window[sItem + i].SetProperty("GroupId", a);
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    let sDeviceName = scJson.QuoteHeader.RootItem[i].SecondaryItem[a].UI__Source_Product_Name + ", " + scJson.QuoteHeader.RootItem[i].SecondaryItem[a].UI__Color + ", " + scJson.QuoteHeader.RootItem[i].SecondaryItem[a].UI__Capacity;
                                    const sDevArray = {
                                        "Handset IMEI": "",
                                        "Item Name": sDeviceName
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                    window[sItem + i].AddChild(ListOfAttr);
                                    ListOfItem.AddChild(window[sItem + i]);
                                }
                            }
                        }
                        if (scJson.QuoteHeader.RootItem[i].SecondaryItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].SecondaryItem.length - 1; a++) {
                                if (scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance) {
                                    window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                    window[sItem + i].SetType("Item");
                                    window[sItem + i].SetProperty("GroupId", a);
                                    window[sItem + i].SetProperty("Name", "Accessory");
                                    window[sItem + i].SetProperty("Type", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Type);
                                    window[sItem + i].SetProperty("Action", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Action);
                                    window[sItem + i].SetProperty("Insurance", "");
                                    window[sItem + i].SetProperty("RemTerm", "");
                                    window[sItem + i].SetProperty("InsPri", "0.00");
                                    window[sItem + i].SetProperty("DeviceCare", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance);
                                    ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                    ListOfAttr.SetType("ListOfAttr");
                                    const sDevArray = {
                                        "Category": "Secondary Device",
                                        "Prepayment Amount": "0.00",
                                        "Accessory Name": scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Item__Name,
                                        "Accessory Code": scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Wearble__Code,
                                        "Accessory RRP Exc GST": "",
                                        "Accessory RRP Inc GST": scJson.QuoteHeader.RootItem[i].SecondaryItem[a].RRP__Inc__GST
                                    };
                                    Object.entries(sDevArray).forEach(([key, value]) => {
                                        Attr = SiebelApp.S_App.NewPropertySet();
                                        Attr.SetType("Attr");
                                        Attr.SetProperty("Name", key);
                                        Attr.SetProperty("Value", value);
                                        ListOfAttr.AddChild(Attr);
                                    });
                                    window[sItem + i].AddChild(ListOfAttr);
                                    ListOfItem.AddChild(window[sItem + i]);
                                }
                            }
                        }
                        //Secondary APP Contract
                        if (scJson.QuoteHeader.RootItem[i].SecondaryItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].SecondaryItem.length - 1; a++) {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("GroupId", a);
                                window[sItem + i].SetProperty("Name", "APP Contract");
                                window[sItem + i].SetProperty("Type", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Type);
                                window[sItem + i].SetProperty("Action", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Action);
                                window[sItem + i].SetProperty("Insurance", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance);
                                window[sItem + i].SetProperty("ProdIntegrationId", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].ProdIntegrationId);
                                window[sItem + i].SetProperty("InsPri", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].InsPri);
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                const sDevArray = {
                                    "Category": "Secondary Device",
                                    "Contract Amount": scJson.QuoteHeader.RootItem[i].SecondaryItem[a].RRP__Inc__GST,
                                    "Contract Amount Override": 0,
                                    "Contract Start Date": "",
                                    "Contract End Date": "",
                                    "IMEI": "",
                                    "Monthly Repayment": "",
                                    "Number of Accessories": 1,
                                    "Prepayment Amount": "0.0",
                                    "Term": "12",
                                    "Term Override": "-",
                                    "Total Accessories RRP Inc GST": scJson.QuoteHeader.RootItem[i].SecondaryItem[a].RRP__Inc__GST
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                            }
                            window[sItem + i].AddChild(ListOfAttr);
                            ListOfItem.AddChild(window[sItem + i]);
                        }
                        //Multi Device Subscription SPID
                        if (scJson.QuoteHeader.RootItem[i].SecondaryItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].SecondaryItem.length - 1; a++) {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("GroupId", a);
                                window[sItem + i].SetProperty("Name", "Multi Device Subscription SPID");
                                window[sItem + i].SetProperty("Type", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Type);
                                window[sItem + i].SetProperty("Action", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Action);
                                window[sItem + i].SetProperty("Insurance", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Insurance);
                                window[sItem + i].SetProperty("ProdIntegrationId", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].ProdIntegrationId);
                                window[sItem + i].SetProperty("InsPri", scJson.QuoteHeader.RootItem[i].SecondaryItem[a].InsPri);
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                const sDevArray = {
                                    "EID": "",
                                    "IMEI": "",
                                    "SKU": scJson.QuoteHeader.RootItem[i].SecondaryItem[a].Wearble__Code,
                                    "SPID": 992555001
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                            }
                            window[sItem + i].AddChild(ListOfAttr);
                            ListOfItem.AddChild(window[sItem + i]);
                        }
                        //Jeeten: added to fix acc - app contract line
                        if (scJson.QuoteHeader.RootItem[i].AccItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].AccItem.length - 1; a++) {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("Name", "Accessory");
                                window[sItem + i].SetProperty("Group Id", a);
                                window[sItem + i].SetProperty("Type", scJson.QuoteHeader.RootItem[i].AccItem[a].Type);
                                window[sItem + i].SetProperty("Action", scJson.QuoteHeader.RootItem[i].AccItem[a].Action);
                                window[sItem + i].SetProperty("Insurance", "");
                                window[sItem + i].SetProperty("ProdIntegrationId", "");
                                window[sItem + i].SetProperty("InsPri", "");
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                const sDevArray = {
                                    "Category": scJson.QuoteHeader.RootItem[i].AccItem[a].Category,
                                    "Prepayment Amount": scJson.QuoteHeader.RootItem[i].AccItem[a].Prepayment__Amount,
                                    "Accessory Name": scJson.QuoteHeader.RootItem[i].AccItem[a].Accessory__Name,
                                    "Accessory Code": scJson.QuoteHeader.RootItem[i].AccItem[a].Accessory__Code,
                                    "Accessory RRP Exc GST": scJson.QuoteHeader.RootItem[i].AccItem[a].Accessory__RRP__Exc__GST,
                                    "Accessory RRP Inc GST": scJson.QuoteHeader.RootItem[i].AccItem[a].Accessory__RRP__Inc__GST
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                                window[sItem + i].AddChild(ListOfAttr);
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                        } //Jeeten: end
                        if (scJson.QuoteHeader.RootItem[i].AccItem.length > 0) {
                            for (let a = 0; a <= scJson.QuoteHeader.RootItem[i].AccItem.length - 1; a++) {
                                window[sItem + i] = SiebelApp.S_App.NewPropertySet();
                                window[sItem + i].SetType("Item");
                                window[sItem + i].SetProperty("Name", "APP Contract");
                                window[sItem + i].SetProperty("Group Id", a);
                                window[sItem + i].SetProperty("Type", scJson.QuoteHeader.RootItem[i].AccItem[a].Type);
                                window[sItem + i].SetProperty("Action", scJson.QuoteHeader.RootItem[i].AccItem[a].Action);
                                window[sItem + i].SetProperty("Insurance", "");
                                window[sItem + i].SetProperty("ProdIntegrationId", "");
                                window[sItem + i].SetProperty("InsPri", "");
                                ListOfAttr = SiebelApp.S_App.NewPropertySet();
                                ListOfAttr.SetType("ListOfAttr");
                                const sDevArray = {
                                    "Category": "Accessory",
                                    "Contract Amount": scJson.QuoteHeader.RootItem[i].AccItem[a].Accessory__RRP__Inc__GST,
                                    "Contract Amount Override": 0,
                                    "Contract Start Date": "",
                                    "Contract End Date": "",
                                    "IMEI": "",
                                    "Monthly Repayment": "",
                                    "Number of Accessories": 1,
                                    "Prepayment Amount": scJson.QuoteHeader.RootItem[i].AccItem[a].Prepayment__Amount,
                                    "Term": "12",
                                    "Term Override": "-",
                                    "Total Accessories RRP Inc GST": scJson.QuoteHeader.RootItem[i].AccItem[a].Accessory__RRP__Inc__GST
                                };
                                Object.entries(sDevArray).forEach(([key, value]) => {
                                    Attr = SiebelApp.S_App.NewPropertySet();
                                    Attr.SetType("Attr");
                                    Attr.SetProperty("Name", key);
                                    Attr.SetProperty("Value", value);
                                    ListOfAttr.AddChild(Attr);
                                });
                                window[sItem + i].AddChild(ListOfAttr);
                                ListOfItem.AddChild(window[sItem + i]);
                            }
                        }
                        window[sRoot + i].AddChild(ListOfItem);
                        ListOfRootItem.AddChild(window[sRoot + i]);
                    }
                }
                //}
                if (createLine === "Y") {
                    Header.AddChild(ListOfRootItem);
                    ListOfHeader.AddChild(Header);
                    SiebMsg.AddChild(ListOfHeader);

                    wfInput.AddChild(SiebMsg);
                    wfInput.SetProperty("Object Id", TheApplication().GetProfileAttr("SSJParentOrderId"));
                    wfInput.SetProperty("ProcessName", "VHA SSJ Configure Service Master Driver Process");
                    console.log(wfInput);
                    wfOutput = wfBSS.InvokeMethod("RunProcess", wfInput);
                    //console.log(wfOutput);
                    //console.log(wfOutput.GetChild(0).propArray);
                }
            } //end of functions
            //Marvin: Added to Group the Offer
            function offerTypeGrouping(offerResponse, curLineItem) {
                offerResponse.forEach(offer => {
                    if (offer.propArray["GPI"] === "Credit") {
                        let offerObj = {
                            UI_Type: offer.propArray["SplRatingType"],
                            Name: offer.propArray["ProductName"],
                            Period: offer.propArray["Period"],
                            Price: offer.propArray["Credit"]
                        };
                        curLineItem.CreditItem.push(offerObj);
                    }
                    if (offer.propArray["GPI"] === "Bonus Data") {
                        let offerObj = {
                            UI_Type: offer.propArray["SplRatingType"],
                            Name: offer.propArray["ProductName"],
                            Period: offer.propArray["Period"],
                            Price: "00.00"
                        };
                        curLineItem.BonusItem.push(offerObj);
                    }
                    if (offer.propArray["SplRatingType"] == "Loyalty Discount" || offer.propArray["GPI"] === "Loyalty") {
                        let offerObj = {
                            UI_Type: offer.propArray["SplRatingType"],
                            Name: offer.propArray["ProductName"],
                            Period: offer.propArray["Period"],
                            Price: offer.propArray["Loyalty"]
                        };
                        curLineItem.DDItem.push(offerObj);
                    }
                });
            } //end of offer grouping
            //Marvin: Added to update Cart Offer if there is a promo code.
            function GetPromoDetails(DataId, promoCode, serv, type, assetIntId) {
                let strPromo = "";
                let container = "";

                serv.forEach(currentLine => {
                    if (currentLine.Id === DataId || currentLine.MSISDN === DataId) {
                        if (type === "Modify") {
                            currentLine.update.Promo = promoCode;
                            currentLine = currentLine.update;
                            strPromo = getOffersSSJ(currentLine, "PromoExistCust", assetIntId);
                        } else {
                            currentLine.Promo = promoCode;
                            strPromo = getOffersSSJ(currentLine);
                        }
                        // Validate promocode input

                        // ✅ Check if all TrigPromoCd are null
                        let allTrigPromoNull = "";
                        if (strPromo) {
                            allTrigPromoNull = strPromo.filter(obj => obj.propArray.TrigPromoCd != "").length;
                        }
                        if (allTrigPromoNull == 0) {
                            // Show error message
                            $(".promo-popup-box .promo-popup-content").addClass("error");
                            $(".promo-popup-box .popup-validation-warning-box .warning-text").text("Promocode could not be applied");
                        } else {
                            $(".promo-popup-box .promo-popup-content").removeClass("error");
                            if (currentLine.offers) {
                                currentLine.offers.splice(0, currentLine.offers.length);
                                currentLine.CreditItem.splice(0, currentLine.CreditItem.length);
                                currentLine.DDItem.splice(0, currentLine.DDItem.length);
                                currentLine.BonusItem.splice(0, currentLine.BonusItem.length);
                                let remOffer = document.querySelectorAll("#offer-" + DataId);
                                remOffer.forEach(offElement => {
                                    offElement.remove();
                                });
                            }

                            if (strPromo) {
                                strPromo.forEach((off, index) => {
                                    let offerChild = {
										SplRatingType: off.propArray["SplRatingType"],
                                        TrigPromoCd: off.propArray["TrigPromoCd"],
                                        Credit: off.propArray["Credit"],
                                        Loyalty: off.propArray["Loyalty"],
                                        Type: off.propArray["Type"],
                                        ProductName: off.propArray["ProductName"],
										GPI: off.propArray["GPI"]
                                    }
                                    currentLine.offers.push(offerChild);
                                });
                                offerTypeGrouping(strPromo, currentLine);
                            }

                            if (currentLine.offers) {
                                currentLine.offers.forEach(off => {
                                    if (off.ProductName) {
                                        let offProdName = "";
                                        let promo = "";
                                        if (off.TrigPromoCd.length > 0 && off.TrigPromoCd !== undefined) {
                                            offProdName = off.TrigPromoCd;
                                            promo = "promo"
                                        } else {
                                            offProdName = off.ProductName;
                                            promo = ""
                                        }

                                        container += `<div id="offer-` + DataId + `" class="prod row">
													<img src="` + VHAAppUtilities.GetDeviceIcon(off.Type) + `" alt="img" class="header-icon cart-icon mr-3">
														<span class="item ${promo}">` + offProdName + `</span>
														<span class="item-list-price toSubtract">-$` + (off.SplRatingType == "Loyalty Discount" ? parseFloat(off.Loyalty).toFixed(2) : off.GPI == "Credit" ? parseFloat(off.Credit).toFixed(2) : off.GPI == "Loyalty" ? parseFloat(off.Loyalty).toFixed(2) : off.GPI == "Bonus Data" ? "00.00" : "") + `</span>
													</div>`;
                                    }
                                });
                            }

                            if (type === "Modify") {
                                $('#vha-existing-box-' + eid).append(container);
                            } else {
                                $('#cart-container-' + DataId + ' #prod-list').append(container);
                            }
                            calcServiceTotal(`cart-container-` + DataId);
                        }
                    }
                });
            } //end Promo Details
            //Marvin: Added to update cart service count
            function CartHeaderCount() {
                const cartHeader = document.querySelectorAll('.header-text.font-weight-bold.new-svc-header');
                cartHeader.forEach((element, index) => {
                    index = index + 1;
                    element.innerText = "New service " + index;
                });
            }
            function popUpMsgSSJ(dataId, assetintegid) {
                let popupHtmlApply = `<div id="remPromoPopup" class="rempromocode-header-modal">
						<div class="SSJ-cart-modal-header"><span class="SSJ-cart-modal-title">Are you sure you want to remove promocode on this service?</span>
							<span class="rem-promo-close">&times;</span></div>
							<div id="step2divider2" class="promodividerbottom"></div>
							<div class="rem-promo-actions">
								<button id="cancelBtn" class="btn btn-cancel">Cancel</button>
								<button id="rempromobtn" class="btn btn-rempromo" data-id="` + dataId + `" ast-int-id="` + assetintegid + `">Yes, remove</button>
							</div>
						</div>`;
                $("body").append(popupHtmlApply);
                dialog = $("#remPromoPopup").dialog({
                    autoOpen: false,
                    zIndex: 10000,
                    resizable: false,
                    width: 650,
                    height: 230,
                    modal: true,
                });
                dialog.dialog("open");

                $("body").off('click').on("click", "#cancelBtn", function () {
                    $("#remPromoPopup").remove();
                }).on("click", '.rem-promo-close', function () {
                    $("#remPromoPopup").remove();
                }).on("click", "#rempromobtn", function () {
                    let btnDataId = $('#rempromobtn')[0].getAttribute("data-id");
                    let currExtService = "";
                    if (assetintegid) { //Jeeten: 19-dec
                        //GetPromoDetails(btnDataId,"",scJson.QuoteHeader.ExistingServices[0],"Modify",assetintegid);
                        currExtService = scJson.QuoteHeader.ExistingServices[0].filter(obj => obj.MSISDN === btnDataId)[0];
                        var idx = currExtService.update.offers.findIndex(off => off.TrigPromoCd);
                        currExtService.update.offers.splice(idx, 1);
                        $('#vha-existing-box-' + btnDataId + ' .item.promo').parent().remove();
                    } else {
                        //GetPromoDetails(btnDataId,"",scJson.QuoteHeader.RootItem,"New");
                        currExtService = scJson.QuoteHeader.RootItem.filter(obj => obj.Id === btnDataId)[0];
                        var idx = currExtService.offers.findIndex(off => off.TrigPromoCd);
                        currExtService.offers.splice(idx, 1);
                        $('#cart-container-' + btnDataId + ' .item.promo').parent().remove();
                    }
                    //Jeeten: 19-dec
                    $('#item-cust-sec' + btnDataId + ' .opt-drop').removeClass("promo-applied");
                    $(".rempromocode-header-modal").remove();
                    calcServiceTotal(`cart-container-` + btnDataId);
                }); //Marvin
            }
            function checkUpgServiceOnLoad() {
                scJson.QuoteHeader.ExistingServices[0].forEach(function (upgLiItem) {
                    //console.log(upgLiItem);
                    if (upgLiItem.update) {
                        let updMSISND = upgLiItem.MSISDN;
                        updateExistingService("", updMSISND, upgLiItem);
                    }
                });
            }
            function getOffersSSJ(serv, UpgChk, astIntegId = "") {
                var HeaderId = "";
                var AstIntId = "";
                var Source = "";
                var vMaxSeq = "";
                var ExtCust = "";
                var DeviceCode = "";
                var DeviceTerm = "";
                var PropSAMId = "";
                var RatePlanSAMId = "";
                var AccCode = "";
                var vOffers = "";
                HeaderId = SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Parent Order Form Applet'].GetBusComp().GetIdValue();
                AstIntId = astIntegId;
                Source = "SSJUI";
                vMaxSeq = getOfferSequence();
                ExtCust = SiebelApp.S_App.GetProfileAttr("SalesCalcExistCust") == "Y" ? "Y" : "N";
                //offer vars
                let offerName = "";
                let SplRatingType = "";
                let period = "";
                let data = "";
                let gpi = "";
                let credit = "";
                let loyalty = "";
                //Marvin: Created for Upgrade.
                let appCode = ""; //Set to null for now as still waiting for Term. Exp Val: AccCode-Term then separated by "|" for multiple.
                let ordType = "";
                let upgOfferType = "";
                let delDevCode = ""; //Waiting for the Payout
                //Marvin: Created for Upgrade.
                if (UpgChk === "PromoExistCust") {
                    if (Object.keys(serv.plan).length > 0 && serv.DeviceItem.length > 0) {
                        upgOfferType = "Upgrade to New Plan";
                    }
                    if (Object.keys(serv.plan).length === 0 && serv.DeviceItem.length > 0) {
                        upgOfferType = "Upgrade RRP on Instalment";
                    }
                } else {
                    if (Object.keys(serv.PlanItem).length > 0 && serv.DeviceItem.length > 0) {
                        upgOfferType = "Upgrade to New Plan";
                    }
                    if (Object.keys(serv.PlanItem).length === 0 && serv.DeviceItem.length > 0) {
                        upgOfferType = "Upgrade RRP on Instalment";
                    }
                }
                if (serv.SrvType === "Upgrade Service") {
                    ordType = "Modify";
                }

                $.map(serv.DeviceItem, function (dev) {
                    if (dev.Name) {
                        DeviceCode = dev.Item__Code;
                        DeviceTerm = dev.DeviceTerm;
                        PropSAMId = dev.PropSAMId;
                    }
                });
                $.map(serv.TabletItem, function (dev) {
                    if (dev.Name) {
                        DeviceCode = dev.Item__Code;
                        DeviceTerm = dev.DeviceTerm;
                        PropSAMId = dev.PropSAMId;
                    }
                });
                if (UpgChk === "PromoExistCust") {
                    if (serv.plan.Name) {
                        RatePlanSAMId = serv.plan.Code;
                    }
                } else {
                    $.map(serv.SDItem, function (SD) {
                        if (SD.Name) {}
                    });
                    if (serv.PlanItem.Name) {
                        RatePlanSAMId = serv.PlanItem.Code;
                    }
                }

                $.map(serv.AccItem, function (dev) {
                    if (dev.Accessory__Code) {
                        AccCode += "|" + dev.Accessory__Code;
                    }
                });
                //HeaderId, AstIntId, Source, vMaxSeq, ExtCust, DeviceCode, DeviceTerm, PropSAMId, RatePlanSAMId
                let sOffers = VHAAppUtilities.fetchOffers(HeaderId, AstIntId, Source, vMaxSeq, ExtCust, DeviceCode, DeviceTerm, PropSAMId, RatePlanSAMId, AccCode, appCode, ordType, upgOfferType, delDevCode, serv.Promo, serv.SrvType);
                if (sOffers) {
                    if (UpgChk === "Y") //Marvin: Added for Upgrade.
                    {
                        console.log("vOffers ", sOffers.GetChildByType("LoosingOffers"));
                        if (sOffers.GetChildByType("LoosingOffers").childArray.length > 0) {
                            let loosingOffer = sOffers.GetChildByType("LoosingOffers");
                            vOffers = loosingOffer.childArray;

                        } else {
                            console.log("No applicable offers to apply.");
                        }
                    } else {
                        console.log("vOffers ", sOffers.GetChildByType("ValidatedOffers"));
                        if (sOffers.GetChildByType("ValidatedOffers").childArray.length > 0) {
                            let validatedOffers = sOffers.GetChildByType("ValidatedOffers");
                            vOffers = validatedOffers.childArray;

                        } else {
                            console.log("No applicable offers to apply.");
                        }
                    }
                }
                return vOffers;
            }
            function getOfferSequence() {
                return "";
            }
            //updateExistingService
            function updateExistingService(upgradeEligibilityReason, UpgEid, UpgLiItem) {
                // if (currentRLI[0].PlanItem.Name) {
                if ($(".cart-container").length >= 10) {
                    //$(`.vha-scj-tabs-cont-main .current-plan-warning-box`).removeClass("displaynone");
                    //$(`.vha-scj-tabs-cont-main .current-plan-warning-box .warning-text`).text("Adding more than 10 services into a quote is not allowed.");
                    addToCartValidationChecks("exceedServices"); //dhana
                    return false;
                }
                $(`.vha-scj-tabs-cont-main .current-plan-warning-box`).addClass("displaynone");
                //let res = cartValidations();
                eid = $('#vha-edit-lnk').attr('data-id');
                let etcAmnt = $('#vha-edit-lnk').attr('etcamnt'); //Marvin
                let assetIntegId = $('#vha-edit-lnk').attr('assetIntId'); //Marvin : Added for CM-6185
                //if(!res){
                let valid = validationMsgs("updateCart", eid);
                if (valid === false) {
                    return false;
                }
                //var eid = $('#vha-edit-lnk').attr('data-id');
                let currExtService = "";
                const selectedTerm = $("#termSelect").val(); //dhana: Term selection popup
                if (resumeQuote === "Y") {
                    currExtService = UpgLiItem;
                    eid = UpgEid;
                } else {
                    currExtService = scJson.QuoteHeader.ExistingServices[0].filter(obj => obj.MSISDN === eid)[0];
                }
                if (currExtService) {
                    if (resumeQuote !== "Y") {
                        if (typeof currExtService.update == "undefined") {
                            const update = [];
                            currExtService["update"] = (update);
                            currExtService["updlog"] = (update);
                        }
                        currExtService.CurrentCartStatus = "existing"; //dhana
                        currExtService.update["plan"] = currentRLI[0].PlanItem;
                        currExtService.update["DeviceItem"] = currentRLI[0].DeviceItem;
                        currExtService.update["AccItem"] = currentRLI[0].AccItem;
                        currExtService.update["SecondaryItem"] = currentRLI[0].SecondaryItem;
                        currExtService.update["PackItem"] = currentRLI[0].PackItem;
                        currExtService.update["TabletItem"] = currentRLI[0].TabletItem;
                        currExtService.update["PayoutDevice"] = currentRLI[0].PayoutDevice;
						currExtService.update["FixedPlanItem"] = currentRLI[0].FixedPlanItem;
						currExtService.update["FixedmodemItem"] = currentRLI[0].FixedmodemItem;
                        if (upgradeEligibilityReason) {
                            currExtService.update["UpgradeEligibilityReason"] = currentRLI[0].UpgradeEligibilityReason; //dhana
                        }
                        if (selectedTerm === "12 months") { //dhana: Term selection popup
                            currExtService.update["PlanContractTerm"] = currentRLI[0].PlanContractTerm;
                            currExtService.update["ContractStartdate"] = currentRLI[0].ContractStartdate;
                            currExtService.update["ContractEnddate"] = currentRLI[0].ContractEnddate;
                        }

                        // Determine upgrade type
                        // currExtService.update.SrvType = "Upgrade Service";
                        // currentRLI[0].SrvType = "Upgrade Service";

                        //dhana
                        if (SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Account Id")) {
                            let updsrvdetails = currExtService.update;
                            updEquipmentLimitCheck = updatedEquipmentLimitCheck("updateCart", updsrvdetails);
                        }
                        //Marvin: Added to update the Array for line Creation
                        currExtService.update.Proposition = currentRLI[0].Proposition;
                        currExtService.update.PropSAMId = currentRLI[0].PropSAMId;
                        currExtService.update.SrvType = currentRLI[0].SrvType; //dhana uncommented
                        currExtService.update.SrvPerMth = currentRLI[0].SrvPerMth;
                        currExtService.update.Promo = currentRLI[0].Promo;

                        //Map to fetch values
                        sOffers = getOffersSSJ(currentRLI[0], "", assetIntegId);
                        if (sOffers) {
                            sOffers.forEach(off => {
                                //currentRLI[0].offers.push(off.propArray);
                                let offerChild = {
                                    GPI: off.propArray["GPI"],
                                    Credit: off.propArray["Credit"],
                                    Loyalty: off.propArray["Loyalty"],
                                    Type: off.propArray["Type"],
                                    ProductName: off.propArray["ProductName"],
                                    SplRatingType: off.propArray["SplRatingType"],
                                    TrigPromoCd: off.propArray["TrigPromoCd"]
                                }
                                currentRLI[0].offers.push(offerChild);
                            });
                            currExtService.update["offers"] = [...currentRLI[0].offers];
                            offerTypeGrouping(sOffers, currentRLI[0]); //Marvin : Added to group the offers.
                            currExtService.update["CreditItem"] = currentRLI[0].CreditItem;
                            currExtService.update["BonusItem"] = currentRLI[0].BonusItem;
                            currExtService.update["DDItem"] = currentRLI[0].DDItem;
                        }
                        //Marvin: To save the update node when saving the Json in DB
                        let updService = {
                            plan: currentRLI[0].PlanItem,
                            DeviceItem: currentRLI[0].DeviceItem,
                            AccItem: currentRLI[0].AccItem,
                            SecondaryItem: currentRLI[0].SecondaryItem,
                            PackItem: currentRLI[0].PackItem,
                            TabletItem: currentRLI[0].TabletItem,
                            PayoutDevice: currentRLI[0].PayoutDevice,
                            UpgradeEligibilityReason: currentRLI[0].UpgradeEligibilityReason,
                            Proposition: currentRLI[0].Proposition,
                            PropSAMId: currentRLI[0].PropSAMId,
                            SrvType: currentRLI[0].SrvType,
                            SrvPerMth: currentRLI[0].SrvPerMth,
                            Promo: currentRLI[0].Promo,
                            offers: [...currentRLI[0].offers],
                            CreditItem: currentRLI[0].CreditItem,
                            BonusItem: currentRLI[0].BonusItem,
                            DDItem: currentRLI[0].DDItem,
							FixedPlanItem: currentRLI[0].FixedPlanItem,
							FixedmodemItem: currentRLI[0].FixedmodemItem
                        }
                        currExtService.update.push(updService);
                        //Marvin: Added to check for loosing Offer in Upgrade
                        if (currentRLI[0].SrvType) {
                            let loosingOffer = getOffersSSJ(currentRLI[0], "Y", assetIntegId);
                            if (loosingOffer) {
                                loosingOffer.forEach(looseoff => {
                                    if (looseoff.propArray["OfferStatus"] === "Invalid") {
                                        let lProdId = looseoff.propArray["ProdId"];
                                        $('#' + eid + "_" + lProdId).addClass('strike');
                                        //$('#' + eid + "_" + lProdId).find("item-list-price toAdd")removeClass('toAdd').addClass('toSubtract')//to enable if need to subract the discount
                                    }
                                });
                            }
                        }

                        manageCartButtons("updateCartExst");
                    }
                    //scJson.QuoteHeader.RootItem.splice(idx, 1, currentRLI[0]);
                    let itm = "";
                    if (resumeQuote === "Y") {
                        itm = currExtService.update[0];
                    } else {
                        itm = currExtService.update;
                    }
                    let container = "";
                    let closer = "";
                    let strike = "";
                    let updateStatus;
                    if (currentRLI[0].SrvType === "Upgrade Service") {
                       //updateStatus = "Upgrade"; //changed for DFA
						 updateStatus = "Rate plan change";
                    } else {
                        updateStatus = "Rate plan change";
                    }
                    //let itm = currExtService.update
                    container += `<div id="prod-list-title" class="prod row mr-auto">
								   <span class="item-title">` + updateStatus + ` :</span>
								   <!--<img src="	https://ek4vlws0378.appc.tpgtelecom.com.au:9001/siebel/images/custom/menu-icons/Tooltip_20x20.svg" alt="img" class="header-icon cart-icon mr-3">-->
								   </div>`;
                    if (itm.plan.Name) {
                        $(`#prod-list-` + eid + ` .plan`).addClass('strike');
                        container += `<div id="prod" class="prod plan row mr-auto">
									<span class="vha-phone-img"><img src="` + VHAAppUtilities.GetDeviceIcon(itm.plan.Type) + `" alt="img" class="header-icon cart-icon mr-3"></span>
											<span class="item">` + itm.plan.Name + `<br><div class="vha-prop-n">` + itm.Proposition + `</div></span>
											<span class="item-list-price toAdd">$` + parseFloat(itm.plan.Price).toFixed(2) + `</span>
										</div>`;
                    }
					if (itm.FixedPlanItem.Name) {
						$(`#prod-list-` + eid + ` .plan`).addClass('strike');
						container += `<div id="prod" class="prod row">
										<img src="` + VHAAppUtilities.GetDeviceIcon(itm.FixedPlanItem.Type) + `" alt="img" class="header-icon cart-icon mr-3">
											<span class="item">` + itm.FixedPlanItem.Name + `<br><div class="vha-prop-n">` + itm.Proposition + `</div></span>
											<span class="item-list-price toAdd">$` + parseFloat(itm.FixedPlanItem.Price).toFixed(2) + `</span>
										</div>`;
					}
                    $.map(itm.DeviceItem, function (dev) {
                        if (dev.Name) {
                            $(`#prod-list-` + eid + ` .mobile`).addClass('strike');
                            container += `<div id="prod" class="prod row">
								<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
							   <span class="item">` + dev.UI__Source_Product_Name + ", " + dev.UI__Color + ", " + dev.UI__Capacity + `</span>
							   <span class="item-list-price toAdd">` + dev.Monthly__Repayment + `</span>
						   </div>`;
                        }
                        if (dev.Insurance) {
                            $(`#prod-list-` + eid + ` .mobile`).addClass('strike');
                            container += `<div id="prod" class="prod row" reldevice = "` + dev.Item__Code + `">
						<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
					   <span class="item">` + dev.Insurance + `</span>
					   <span class="item-list-price toAdd">$` + dev.InsPri + `</span>
						   </div>`;
                        }
                    });
					$.map(itm.FixedmodemItem, function (dev) {
						if (dev.FixedModem__Name) {
							$(`#prod-list-` + eid + ` .mobile`).addClass('strike');
							container += `<div id="prod" class="prod row">
							<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
								<span class="item">` + dev.FixedModem__Name + `</span>
								<span class="item-list-price toAdd">$` + formatNumber(dev.RRP__Inc__GST) + `</span>
							</div>`;
						}
					});

                    $.map(itm.TabletItem, function (SD) {
                        if (SD.UI__Source_Product_Name) {
                            $(`#prod-list-` + eid + ` .SD`).addClass('strike');
                            container += `<div id="prod" class="prod row">
									<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + SD.UI__Source_Product_Name + `</span>
										<span class="item-list-price toAdd">` + SD.Monthly__Repayment + `</span>
									</div>`;
                        }
                        if (SD.Insurance) {
                            container += `<div id="prod" class="prod row" reldevice = "` + SD.Item__Code + `">
								<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
									<span class="item">` + SD.Insurance + `</span>
									<span class="item-list-price toAdd">$` + SD.InsPri + `</span>
						   </div>`;
                        }
                    });
                    $.map(itm.SecondaryItem, function (SD) {
                        if (SD.Item__Name) {
                            container += `<div id="prod" class="prod row">
									<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + SD.Item__Name + `</span>
										<span class="item-list-price toAdd">$` + SD.RRP__Inc__GST + `</span>
						   </div>`;
                        }
                        if (SD.Insurance) {
                            container += `<div id="prod" class="prod row" reldevice = "` + SD.Item__Code + `">
								<img src="` + VHAAppUtilities.GetDeviceIcon("tablet") + `" alt="img" class="header-icon cart-icon mr-3">
									<span class="item">` + SD.Insurance + `</span>
									<span class="item-list-price toAdd">$` + SD.InsPri + `</span>
						   </div>`;
                        }
                    });

                    $.map(itm.AccItem, function (dev) {
                        if (dev.Accessory__Name) {
                            container += `<div id="prod" class="prod row">
								<img src="` + VHAAppUtilities.GetDeviceIcon(dev.Type) + `" alt="img" class="header-icon cart-icon mr-3">
									<span class="item">` + dev.Accessory__Name + `</span>
									<span class="item-list-price toAdd">$` + dev.Accessory__RRP__Inc__GST + `</span>
						</div>`;
                        }
                    });
                    $.map(itm.offers, function (off) {
                        if (off.ProductName) {
                            let offProdName = "";
                            if (off.TrigPromoCd.length > 0 && off.TrigPromoCd !== undefined) {
                                offProdName = off.TrigPromoCd
                            } else {
                                offProdName = off.ProductName
                            }

                            container += `<div id="offer-` + eid + `" class="prod row">
									<img src="` + VHAAppUtilities.GetDeviceIcon(off.Type) + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">` + offProdName + `</span>
										<span class="item-list-price toSubtract">-$` + (off.SplRatingType == "Loyalty Discount" ? parseFloat(off.Loyalty).toFixed(2) : off.GPI == "Credit" ? parseFloat(off.Credit).toFixed(2) : off.GPI == "Loyalty" ? parseFloat(off.Loyalty).toFixed(2) : off.GPI == "Bonus Data" ? "00.00" : "") + `</span>
									</div>`;
                        }
                    });
                    //Marvin: Added for Early upg fee.
                    if (etcAmnt !== "undefined" && etcAmnt !== "0" && etcAmnt !== "") {
                        if (resumeQuote !== "Y") {
							container += `<div id="etc-` + eid + `" class="prod row">
									<img src="` + VHAAppUtilities.GetDeviceIcon("percentage") + `" alt="img" class="header-icon cart-icon mr-3">
										<span class="item">Early upgrade fee</span>
										<span class="item-list-price toAdd">$` + etcAmnt + `</span>
									</div>`;
						}
                    } //Marvin
                    else { //dhana : Added for Early upg fee for planterm popup
                        if (selectedTerm === "12 months") {
                            etcAmnt = "0";
                            container += `<div id="etc-` + eid + `" class="prod row">
										<img src="` + VHAAppUtilities.GetDeviceIcon("percentage") + `" alt="img" class="header-icon cart-icon ml-4">
											<span class="item ml-3">Early upgrade fee</span>
											<span class="item-list-price mr-5 toAdd">$` + etcAmnt + `</span>
										</div>`;
                        }
                    } //dhana

                    closer = `</div>`;
                    //`<div id="item-cust-sec` + eid + `" class="item-cust-sec row"><button data-id="` + eid + `" id="item-edit-btn-` + eid + `" class="item-edit-btn">Edit</button><select id="opt-drop` + eid + `" class="opt-drop"><option selected disabled value=""></option><option value="remove">Remove</option></select></div></div></div>`

                    container = container + closer;
                    $('#cart-container-' + eid).removeClass("editing").addClass("edited");
                    $('.cart-container.edited .serv-status1').removeClass("displaynone");
                    $('#vha-existing-box-' + eid).children().remove();
                    $('#vha-existing-box-' + eid).append(container);
                    itm.CartStatus = "addedToCart";
                    calcServiceTotal(`cart-container-` + eid);
                    //itm.Mode = "Edit";
                    //Delete service button :Jeet
                    /*$("#vha-msg-ln").removeClass("displaynone");
                    $("#vha-msg-ln").addClass("vha-msg-update");
                    $("#vha-msg-title").html(`
							<span><img src="` + VHAAppUtilities.GetDeviceIcon("green_tick") + `" alt="img" class="header-icon cart-icon pr-4 ml-2"></span><Strong> Cart updated</Strong>
						<span id="vha-edit-close" class="vha-edit-close float-right ml-auto mr-4 pr-4">X</span>`);
                    $('#vha-message-box').html('<div>Changes have been made to your order successfully. Select a new item below, edit another service or click Create quote or Create order to continue.</div>');
                    $('#vha-edit-close').off('click').on('click', function () {
                        $('#vha-msg-ln').addClass("displaynone");
                        $("#vha-msg-ln").removeClass("vha-msg-update");
                    });*/
					// added by sabeeha defect CM-6853
					$(`#vha-ssj-msg`).removeClass('displaynone');
					$(`#vha-ssj-msg`).html(`<div id="header-msg-title" class="header-msg-title"><div id="vha-header" class="vha-header"><span class="tick-icon"><img src="images/custom/menu-icons/green_tick_24x24.svg" alt="img" class="header-icon cart-icon pr-4 ml-2"/></span><span class="vha-title-cart">Cart updated</span><span id="header-msg-box-close" class="header-msg-box-close float-right ml-auto mr-1 pr-2">X</span></div><div id="vha-header-text" class="vha-header-text">Changes have been made to your order successfully. Select a new item below, edit another service or click Create quote or Create order to continue.</div></div>`);
					$('#header-msg-box-close').off('click').on('click', function () {
						$('#vha-ssj-msg').addClass("displaynone");
					});
					$('#vha-ssj-msg').show();
					// added by sabeeha defect CM-6853
					//vinay started
                    $('#vha-ssj-view-tittle').text("Add new service");
                    $(".vha-scj-st3-tabs").removeClass("VHAIGNDisplayNone");
                    $('.vha-scj-step3-upd').removeClass("displaynone");
                    $('.vha-scj-step3-nxt').addClass("displaynone");
					$('.vha-oom-container').addClass('displaynone');
					//vinay ended here
                    //sowmya
                    $('#opt-drop' + eid).on('change', function () {
                        var selectedValue = $(this).val();
                        if (selectedValue == "remove") {
                            $(`.availableplansheadingcontainer1 .current-plan-warning-box`).addClass("displaynone");
                            let sId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('data-id');
                            var idx = scJson.QuoteHeader.RootItem.findIndex(item => item.Id === sId);
                            if (idx > -1) {
                                scJson.QuoteHeader.RootItem.splice(idx, 1);
                                $("#cart-container-" + sId).remove();
                                calcTotalCharges();
                            }
                            $(this).val(''); // added by VK for ST defect
                        } else if (selectedValue == "applypromocode") {
                            let sDataId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('data-id'); //Marvin: Added to Capture the Id of the Cart
                            let sAstIntegId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('assetintid'); //Marvin: Added for CM-6185
                            sApplypromopopup(sDataId, sAstIntegId);
                            $(this).val(''); // added by VK for ST defect
                        } else if (selectedValue == "removeallchanges") { //added by vinay kumar
                            removeExistSerPopup();
                            $(this).val(''); // added by VK for ST defect
                        } else if (selectedValue == "removepromocode") { //Marvin: Added to remove
                            let sDataId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('data-id');
                            let sAstIntegId = $(this).closest(".item-cust-sec").find(".item-edit-btn").attr('assetintid');
                            popUpMsgSSJ(sDataId, sAstIntegId);
                            $(this).val(''); // added by VK for ST defect
                        }
                    });

                    $('.item-header').off('click').on('click', function () {
                        const Accrbody = $(this).next('.sec-container');
                        const Accrarrow = $(this).find('.arrow-icon');
                        Accrbody.slideToggle("slow");
                        Accrarrow.toggleClass('rotate');
                    });

                    calcTotalCharges();

                    //switch button
                    $('.vha-scj-step3-upd').addClass("displaynone");
                    $('.vha-scj-step3-nxt').removeClass("displaynone");
                    // $('#vha-msg-ln').addClass("displaynone");

                    //reset cuurentrli
                    let Temp_scJson = JSON.parse(JSON.stringify(OriginalJSON()));
                    currentRLI = [];
                    currentRLI.push(Temp_scJson.QuoteHeader.RootItem[0]);
                    currentRLI[0].Id = 'QLI-' + (scJson.QuoteHeader.RootItem.length + 1);
                    currentRLI[0].SrvType = "New Service";

                    // reset tiles
                    ResetDeviceTiles();
                    SiebelApp.S_App.SetProfileAttr("msisdn", ""); // added by vinay kumar
                    //reset plansTiles
                    resetPlansTiles();

                    //resetButtons: jeeten
                    const buttons = document.querySelectorAll(".vha-scj-cart-summary button");
                    buttons.forEach(button => {
                        button.disabled = false;
                    });
                    //dhana
                    const selectElement = document.querySelectorAll(".opt-drop");
                    selectElement.forEach(select => {
                        select.classList.remove("disabled-select");
                    });
                    //Marvin: Added to enable Configure Selected when item added to Cart
                    $(".vha-scj-step3-cfg-slcd-serv").removeClass("btnDisabled");
                } //end of currExtService
            }
            //calc service total: jeeten
            function calcServiceTotal(divId) {
                var totalPrice = 0;
                var recurrringCharges = 0;
                $("#" + divId + " .prod:not(.strike) .item-list-price.toAdd").each(function () {
                    const price = parseFloat($(this).text().replace(/[^0-9.]/g, ''));
                    if (!isNaN(price)) {
                        totalPrice += price;
                    }
                });
                $("#" + divId + " .prod:not(.strike) .item-list-price.toSubtract").each(function () {
                    const price = parseFloat($(this).text().replace(/[^0-9.]/g, ''));
                    if (!isNaN(price)) {
                        totalPrice -= price;
                    }
                });
                $("#" + divId + " .vha-service-cost").text("$" + formatNumber(totalPrice.toFixed(2)));
                calcTotalCharges();
            }
            function calcExtServiceTotal(divId) {
                var totalPrice = 0;
                var recurrringCharges = 0;
                $("#" + divId + " .prod:not(.strike) .item-list-price.toAdd").each(function () {
                    const price = parseFloat($(this).text().replace(/[^0-9.]/g, ''));
                    if (!isNaN(price)) {
                        totalPrice += price;
                    }
                });
                $("#" + divId + " .prod:not(.strike) .item-list-price.toSubtract").each(function () {
                    const price = parseFloat($(this).text().replace(/[^0-9.]/g, ''));
                    if (!isNaN(price)) {
                        totalPrice -= price;
                    }
                });
                $("#" + divId + " .vha-service-cost").text("$" + formatNumber(totalPrice.toFixed(2)));
                calcTotalCharges();
            }
            //calc current existing Charges: jeeten dec-2025
            function calcExtCharges() {
                var recurrringCharges = 0.00;
                $('#vha-scj-Existing-services .item-header .vha-service-cost').each(function () {
                    const price = parseFloat($(this).text().replace(/[^0-9.]/g, ''));
                    if (!isNaN(price)) {
                        recurrringCharges += price;
                    }
                });
                $("#vha-rec-amount-ext").text('$' + formatNumber(recurrringCharges.toFixed(2))); //Jeeten: dec-2025
                $("#vha-Total-bill-ext").text('$' + formatNumber(recurrringCharges.toFixed(2))); //Jeeten: dec-2025
            }
            //calc total price: jeeten
            function calcTotalCharges() {
               var recurrringCharges = 0.00;
				var onetimeCharges = 0.00;
				var sTotal= 0.00;
				var subtotal = 0.00;//DFA
				var sDeliveryfee = 0.00;//DFA
				var sDiscounts = 0.00;//DFA				
				$('#vha-scj-Existing-services .item-header .vha-service-cost').each(function(){
					const price = parseFloat($(this).text().replace(/[^0-9.]/g, ''));
					if (!isNaN(price)) {
						recurrringCharges += price;
					}
				});
				/*commenting until further confirmation - harika
				if ($('#vha-scj-New-services .item-header').length > 0) {
				        sDeliveryfee = 10.00; // Apply delivery fee only if new services exist
				    }
					*/

				$("#vha-rec-amount-ext").text('$'+ formatNumber(recurrringCharges.toFixed(2)));
				$("#vha-Total-bill-ext").text('$'+ formatNumber(recurrringCharges.toFixed(2)));
				$('#vha-scj-New-services .item-header .vha-service-cost').each(function(){
					const price = parseFloat($(this).text().replace(/[^0-9.]/g, ''));
					if (!isNaN(price)) {
						recurrringCharges += price;
					}
				});
			//	$('#vha-sub-total').text('$'+ recurrringCharges.toFixed(2));//DFA
			//	$('#vha-del-fee').text('$'+ sDeliveryfee.toFixed(2));//DFA
				$("#vha-sub-total").text('$'+ formatNumber(recurrringCharges.toFixed(2)));
				$("#vha-del-fee").text('$'+ formatNumber(sDeliveryfee.toFixed(2)));
				
				if (vVHANewOrg == "TPG" || vVHANewOrg == "iiNet")//DFA
					$('#vha-rec-amount').text('$'+ recurrringCharges.toFixed(2) + '/mo');
				else
					$('#vha-rec-amount').text('$'+ recurrringCharges.toFixed(2));
				if (vVHANewOrg == "TPG" || vVHANewOrg == "iiNet")//DFA
					sTotal = recurrringCharges+ sDeliveryfee;
				else
					sTotal = recurrringCharges+ onetimeCharges;			
				$("#vha-Total-bill").text('$'+ formatNumber(sTotal.toFixed(2)));
				//update total amount in Json 
				if (vVHANewOrg == "TPG" || vVHANewOrg == "iiNet")//DFA
				   // scJson.QuoteHeader.AllCostPerMonth = parseFloat(recurrringCharges.toFixed(2));
				    	scJson.QuoteHeader.AllCostPerMonth = parseFloat(formatNumber(recurrringCharges.toFixed(2)));
				else
					scJson.QuoteHeader.AllCostPerMonth = parseFloat(formatNumber(sTotal.toFixed(2)));
			}
			

            function manageCartButtons(evt) {
                if (evt == "addedToCart") {
                    if ($('#vha-scj-New-services .cart-items-container').length > 0) {
                        $('.rem-all-serv-sec').removeClass("displaynone");
                        $('#nonewservices').addClass("displaynone");
                        //Update Due Today (PrePayment): Jeeten
                        //    $('#vha-due-today').text('$'+parseFloat(prepaymentAmount).toFixed(2));
                    }
                    setTimeout(function() {
                        //$(`#vha-ssj-msg`).focus();
                        $(`#vha-ssj-msg`)[0].scrollIntoView({ behavior: 'smooth', block: 'start' }); // Jeeten: scroll to this section
                    }, 50);
                }
                if (evt == "UpdateCart") {
                    if ($('#vha-scj-New-services .cart-items-container').length > 0) {
                        $('.rem-all-serv-sec').removeClass("displaynone");
                        $('#nonewservices').addClass("displaynone");
                        //Update Due Today (PrePayment): Jeeten
                        // $('#vha-due-today').text('$'+prepaymentAmount);
                    }
                    $('#vha-msg-ln').addClass("displaynone");
                    setTimeout(function() {
                        //$(`#vha-ssj-msg`).focus();
                        $(`#vha-ssj-msg`)[0].scrollIntoView({ behavior: 'smooth', block: 'start' }); // Jeeten: scroll to this section
                    }, 50);
                }
                if (evt == "removeService") {
                    if ($('#vha-scj-New-services .cart-items-container').length == 0) {
                        $('.rem-all-serv-sec').addClass("displaynone");
                        $('#nonewservices').removeClass("displaynone");
                        //Update Due Today (PrePayment): Jeeten
                        //    $('#vha-due-today').text('$'+prepaymentAmount);
                    }
                }
                if (evt == "removeNewServices") {
                    if ($('#vha-scj-New-services .cart-items-container').length == 0) {
                        $('.rem-all-serv-sec').addClass("displaynone");
                        $('#nonewservices').removeClass("displaynone");
                        //Update Due Today (PrePayment): Jeeten
                        //    $('#vha-due-today').text('$'+prepaymentAmount);
                    }
                }
                if (evt === "updateCartExst") {
                    //Update Due Today (PrePayment): Jeeten
                    //    $('#vha-due-today').text('$'+prepaymentAmount);
                    //Update one time charge : Dhana
                    $('#vha-msg-ln').addClass("displaynone");
                    setTimeout(function() {
                        $(`#vha-ssj-msg`)[0].scrollIntoView({ behavior: 'smooth', block: 'start' }); // Jeeten: scroll to this section
                    }, 50);
                    $('#vha-ot-amount').text('$' + parseFloat(totalPayOutAmount).toFixed(2));
                }
                if (evt === "extstRemoveAllChanges") {
                    //Update Due Today (PrePayment): Jeeten
                    //    $('#vha-due-today').text('$'+prepaymentAmount);
                    //Update one time charge : Jeeten
                    $('#vha-ot-amount').text('$' + parseFloat(totalPayOutAmount).toFixed(2));
                }
            }
            //added by vinay kumar
            function sApplypromopopup(dataId, assetintegid) {
                var popupHtmlApply = `<div id="promoPopup" class="promo-popup-overlay">
				<div class="promo-popup-box">
							<div class="promo-code-header">
					<span class="promo-popup-close">&times;</span>
					<h3 class="header-popup-title">Apply promocode</h3> </div>
					<div id="step2divider1" class="promodividertop"></div>
					<div class="promo-popup-content">
						<label for="promoInput">Promocode</label>
						<input type="text" id="promoInput" placeholder="Enter promocode">
						<div class="popup-validation-warning-box">
							<span class="warning-icon">
								<img src="images/custom/red-warning_16x16.svg">
							</span>
							<span class="warning-text">Promocode could not be applied</span>
						</div>
					</div>
					<div id="step2divider2" class="promodividerbottom"></div>
					<div class="promo-popup-actions">
						<button id="cancelBtn" class="btn btn-cancel">Cancel</button>
						<button id="applyBtn" class="btn btn-applypromo" data-id="` + dataId + `" ast-int-id="` + assetintegid + `">Apply promocode</button>
					</div>
				</div>
			</div>`;
                $("body").append(popupHtmlApply);
                var dialog = $("#promoPopup").dialog({
                    autoOpen: false,
                    zIndex: 10000,
                    resizable: false,
                    width: 480,
                    height: 'auto',
                    modal: true,
                    open: function () {
                        $(".ui-dialog-titlebar").hide();
                        // hide default title bar
                    }
                });
                dialog.dialog("open");
                $("body").off('click').on("click", "#cancelBtn", function () { // added by vinay kumar
                    $("#promoPopup").remove();
                    $(".rempromocode-header-modal").remove();
                }).on("click", '.promo-popup-close', function () { // added by vinay kumar
                    $("#promoPopup").remove();
                }).on("click", "#applyBtn", function () { //Marvin: Added to update the offer in the cart when Promo is applied.
                    //let inpPromoCode = document.getElementById("promoInput").value;
                    let parentPromoCode = $(this).closest('#promoPopup');
                    let inpPromoCode = parentPromoCode.find('#promoInput').val();
                    let btnDataId = $('#applyBtn')[0].getAttribute("data-id");
                    let btnAstIntId = $('#applyBtn')[0].getAttribute("ast-int-id");

                    if (assetintegid) {
                        GetPromoDetails(btnDataId, inpPromoCode, scJson.QuoteHeader.ExistingServices[0], "Modify", assetintegid);
                    } else {
                        GetPromoDetails(btnDataId, inpPromoCode, scJson.QuoteHeader.RootItem, "New");
                    }
                    if (inpPromoCode != "") {
                        $('#rempromo-' + btnDataId).prop('disabled', false);
                    }
                    if (!$(".promo-popup-box .promo-popup-content").hasClass("error")) {
                        $(".removeser-header-modal").remove();
                        $("#promoPopup").remove(); // added by VK for SIT defect
                        $('#item-cust-sec' + btnDataId + ' .opt-drop').addClass("promo-applied");
                    } else {
                        $('#item-cust-sec' + btnDataId + ' .opt-drop').removeClass("promo-applied");
                    }

                });
            };
            function removeSerPopup() { //added by vinay kumar
                var popupHtmlApply = `<div class="removeser-header-modal">
				  <div class="SSJ-cart-modal-header">
				    <span class="SSJ-cart-modal-title">Are you sure you want to remove this new service?</span>
				    <span class="promo-popup-close">&times;</span>
				  </div>
				  <div id="step2divider2" class="promodividerbottom"></div>
				  <div class="promo-popup-actions">
				    <button id="cancelBtn" class="btn btn-cancel">No, go back</button>
				    <button id="yesRemove" class="btn btn-applypromo">Yes, remove</button>
				  </div>
				</div>`;
                $("body").append(popupHtmlApply);
                var dialog = $(".removeser-header-modal").dialog({
                    autoOpen: false,
                    zIndex: 10000,
                    resizable: false,
                    width: 650,
                    height: 230,
                    modal: true,
                });
                dialog.dialog("open");
                $("body").off('click').on("click", "#cancelBtn", function () { // added by vinay kumar
                    $(".removeser-header-modal").remove();
                }).on("click", '.promo-popup-close', function () { // added by vinay kumar
                    $(".removeser-header-modal").remove();
                }).on("click", '#yesRemove', function () { // added by vinay kumar
                    $(".removeser-header-modal").remove();
                    $(`.availableplansheadingcontainer1 .current-plan-warning-box`).addClass("displaynone");
                    var idx = scJson.QuoteHeader.RootItem.findIndex(item => item.Id === sId);
                    if (idx > -1) {
                        scJson.QuoteHeader.RootItem.splice(idx, 1);
                        $("#cart-container-" + sId).remove();
                        calcServiceTotal(`cart-container-` + sId);
                        //Marvin: Added to disable Configure Selected when item is remove to cart
                        if (document.querySelectorAll(".cart-container").length == 0) {
                            $(".vha-scj-step3-cfg-slcd-serv").addClass("btnDisabled");
                        }
                        manageCartButtons("removeService");
                        //dhana
                        if (SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Parent Order Form Applet"].GetBusComp().GetFieldValue("Account Id")) {
                            updEquipmentLimitCheck = updatedEquipmentLimitCheck("removeService");
                            $(`.vha-scj-tabs-cont-main .validation-warning-box`).addClass("displaynone");
                        }
                        //Marvi: Added for Cart Numbering
                        CartHeaderCount();
                        sMSPAvailable = "N"; //vinay: MSP check
                    }
                });
            };
            function sMspButtonCheckPopup() { //added by vinay kumar
                var popupHtmlApply = `<div class="removeser-header-modal">
			  <div class="SSJ-cart-modal-header">
				<span class="SSJ-cart-modal-title">Some items in your cart need final values to be <br />
				calculated before proceeding.Please click calculate <br />
				Bundle & Save to update pricing and proceed.</span>
				<span class="promo-popup-close mr-3"><img src="images/custom/menu-icons/Cross_20x20.svg"/></span>
			  </div>
			  <div id="step2divider2" class="promodividerbottom"></div>
			  <div class="promo-popup-actions">
				<button id="cancelBtn" class="btn btn-cancel">Go back</button>
				<button id="mspbutton" class="btn btn-applypromo">Calculate Bundle & Save</button>
			  </div>
			</div>`;
                $("body").append(popupHtmlApply);
                var dialog = $(".removeser-header-modal").dialog({
                    autoOpen: false,
                    zIndex: 10000,
                    resizable: false,
                    width: 680,
                    height: 270,
                    modal: true,
                });
                dialog.dialog("open");
                $("body").off('click').on("click", "#cancelBtn", function () { // added by vinay kumar
                    $(".removeser-header-modal").remove();
                }).on("click", '.promo-popup-close', function () { // added by vinay kumar
                    $(".removeser-header-modal").remove();
                }).on("click", '#mspbutton', function () { // added by vinay kumar
                    $(".removeser-header-modal").remove();
                    $('#vha-msp-offer-btn').trigger("click");
                });
            };
            function removeExistSerPopup() { //added by vinay kumar
                var popupHtmlApply = `<div class="removeser-header-modal">
			  <div class="SSJ-cart-modal-header">
				<span class="SSJ-cart-modal-title">Are you sure you want to remove all changes on this service?</span>
				<span class="promo-popup-close">&times;</span>
			  </div>
			  <div id="step2divider2" class="promodividerbottom"></div>
			  <div class="promo-popup-actions">
				<button id="cancelBtn" class="btn btn-cancel">No, go back</button>
				<button id="yesRemoveExistSer" class="btn btn-applypromo">Yes, remove</button>
			  </div>
			</div>`;
                $("body").append(popupHtmlApply);
                var dialog = $(".removeser-header-modal").dialog({
                    autoOpen: false,
                    zIndex: 10000,
                    resizable: false,
                    width: 650,
                    height: 230,
                    modal: true,
                });
                dialog.dialog("open");
                $("body").off('click').on("click", "#cancelBtn", function () { // added by vinay kumar
                    $(".removeser-header-modal").remove();
                }).on("click", '.promo-popup-close', function () { // added by vinay kumar
                    $(".removeser-header-modal").remove();
                }).on("click", '#yesRemoveExistSer', function () { // added by vinay kumar
                    $(".removeser-header-modal").remove();
                    let sExitServMsisdn = eid;
                    let existService = scJson.QuoteHeader.ExistingServices[0];
                    existService.forEach(function (service) {
                        if (service.MSISDN === sExitServMsisdn) {
                            $('#vha-existing-box-' + sExitServMsisdn).find('#prod').remove();
                            $('#vha-existing-box-' + sExitServMsisdn).find('#prod-list-title').remove()
                            $('#prod-list-' + sExitServMsisdn).children().removeClass('strike');
                            $('#cart-container-' + sExitServMsisdn).removeClass('edited');
                            updEquipmentLimitCheck = updatedEquipmentLimitCheck("extstRemoveAllChanges", service.update);
                            service.update = [];
                            service.updlog = [];
                            manageCartButtons("extstRemoveAllChanges");
                            calcServiceTotal(`cart-container-` + service.MSISDN);
                        } // if end
                    }); // end of loop for msisdn
                }); // end of button click
            };
            function updateselectAddress(elementId) {
                //const selectAddressillingAccount = document.getElementById('vha-ign-billingAccounts');
                const selectAddress = document.getElementById(elementId);
                // Clear all options
                selectAddress.innerHTML = '';
                const opt = document.createElement('option');
                opt.value = "";
                opt.text = "Select";
                opt.setAttribute('disabled', 'true');
                opt.setAttribute('selected', 'true');
                opt.setAttribute('hidden', 'true');
                opt.setAttribute('required', 'true');
                selectAddress.appendChild(opt);
                // Add default addresses first
                DefaultListOfAddress.forEach(addr => {
                    const opt = document.createElement('option');
                    opt.value = addr.fullAddress;
                    opt.text = addr.fullAddress;
                    selectAddress.appendChild(opt);
                });
                // Filter and add dynamic addresses based on billing account
                /*const filteredDynamic = DynamicListOfAddress.filter(
                addr => addr.billingAccount === selectedBillingAccount
                );*/

                /*filteredDynamic.forEach(addr => {
                const opt = document.createElement('option');
                opt.value = addr.fullAddress;
                opt.text = addr.fullAddress;
                selectAddress.appendChild(opt);
                });*/
            }
            function existingAddressPSMACall(selectedBA) {
                const selectedAddress = ExistAddrPsma.find(addr => addr.VHAFullAddressPIC === selectedBA);
                if (selectedAddress) {
                    // coverage check start
					//Marvin: Added to capture coverage check lati and longi.
					ccLatitude = selectedAddress.latitude;
					ccLongitude = selectedAddress.longitude;
					
                    var nser = SiebelApp.S_App.GetService("VF BS Process Manager");
                    var nInputs = SiebelApp.S_App.NewPropertySet();
                    nInputs.SetProperty("Service Name", "VHA Store Pickup Reservation Service Sales Calc");
                    nInputs.SetProperty("role", "VCS");
                    nInputs.SetProperty("GNAFId", selectedAddress.address_identifier);
                    nInputs.SetProperty("longitude", selectedAddress.longitude); //??
                    nInputs.SetProperty("latitude", selectedAddress.latitude);

                    nInputs.SetProperty("Method Name", "CoverageCheck");
                    var ROups = nser.InvokeMethod("Run Process", nInputs);
                    var s4G,
                    s5G,
                    s5Gsa,
                    s5Gnsa;
                    var resultCov = [];
                    for (let i = 0; i < ROups.GetChildByType("ResultSet").childArray[1].childArray.length; i++) {
                        var curPropArr = ROups.GetChildByType("ResultSet").childArray[1].childArray[i].propArray;
                        resultCov.push(curPropArr);
                    }
                    var suiURL = SiebelApp.S_App.GetProfileAttr("URL1");
                    const arrSite = [...new Set(resultCov.map(x => x.Site))];
                    arrSite.forEach(function (item1, index) {
                        var arrNetwork = resultCov.filter(function (a) {
                            return a.Site == item1;
                        });
                        arrNetwork.forEach(function (item2, index) {
                            if (item2.PropName != "") {
                                switch (item1) {
                                case "4G/5G Home Internet":
                                    switch (item2.PropName) {
                                    case "is4G":
                                        MapShed.FWA.f4G.is4G = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is5G":
                                        MapShed.FWA.f5G.is5G = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is5Gsa":
                                        MapShed.FWA.f5GSA.is5Gsa = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is5Gnsa":
                                        MapShed.FWA.f5GNSA.is5Gnsa = item2.PropValue == "true" ? true : false;
                                        break;
                                    };
                                    break;
                                case "Mobile Coverage": //"mobilestatus":
                                    switch (item2.PropName) {
                                    case "is5Gindoor":
                                        MapShed.Mobile.m5G.indoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is5Goutdoor":
                                        MapShed.Mobile.m5G.outdoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is5GindoorNsa":
                                        MapShed.Mobile.m5GNSA.indoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is5GoutdoorNsa":
                                        MapShed.Mobile.m5GNSA.outdoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is5GindoorSa":
                                        MapShed.Mobile.m5GSA.indoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is5GoutdoorSa":
                                        MapShed.Mobile.m5GSA.outdoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is4Gindoor":
                                        MapShed.Mobile.m4G.indoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is4Goutdoor":
                                        MapShed.Mobile.m4G.outdoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is4GindoorNsa":
                                        MapShed.Mobile.m4GNSA.indoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is4GoutdoorNsa":
                                        MapShed.Mobile.m4GNSA.outdoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is4GindoorSa":
                                        MapShed.Mobile.m4GSA.indoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is4GoutdoorSa":
                                        MapShed.Mobile.m4GSA.outdoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is3Gindoor":
                                        MapShed.Mobile.m3G.indoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    case "is3Goutdoor":
                                        MapShed.Mobile.m3G.outdoor = item2.PropValue == "true" ? true : false;
                                        break;
                                    }
                                    break;
                                default:
                                    break;
                                }

                            }
                        });
                        var div = "";
                        switch (item1) {
                        case "4G/5G Home Internet":
                            var dVal = MapShed.FWA.f4G.is4G == true ? "4G - Available" : "4G - Not available";
                            var dCls = MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";
                            s4G = MapShed.FWA.f4G.is4G;
                            // Hari 31/may/2024
                            if (s4G == false) {
                                $("#vha-sc-4G-Avl .vha-sc-coverageStatus").addClass("CSRed");
                                $("#vha-sc-4G-home-status").text(dVal);
                            } else {
                                $("#vha-sc-4G-Avl .vha-sc-coverageStatus").addClass("CSGreen");
                                $("#vha-sc-4G-home-status").text(dVal);
                            }

                            var dVal = MapShed.FWA.f5G.is5G == true ? "5G - Available" : "5G - Not available";
                            var dCls = MapShed.FWA.f5G.is5G == true ? "ccmsGreen" : "ccmsRed";
                            s5G = MapShed.FWA.f5G.is5G;
                            if (s5G == false) {
                                $("#vha-sc-5G-NA .vha-sc-coverageStatus").addClass("CSRed");
                                $("#vha-sc-5G-home-status").text(dVal);
                            } else {
                                $("#vha-sc-5G-NA .vha-sc-coverageStatus").addClass("CSGreen");
                                $("#vha-sc-5G-home-status").text(dVal);
                            }

                            var dVal = MapShed.FWA.f5GNSA.is5Gnsa == true ? "5G NSA - Available" : "5G NSA - Not available";
                            var dCls = MapShed.FWA.f5GNSA.is5Gnsa == true ? "ccmsGreen" : "ccmsRed";

                            s5Gnsa = MapShed.FWA.f5GNSA.is5Gnsa;
                            if (s5Gnsa == false) {
                                $("#vha-sc-5GNSA-NA .vha-sc-coverageStatus").addClass("CSRed");
                                $("#vha-sc-5GNSA-home-status").text(dVal);
                            } else {
                                $("#vha-sc-5GNSA-NA .vha-sc-coverageStatus").addClass("CSGreen");
                                $("#vha-sc-5GNSA-home-status").text(dVal);
                            }

                            break;
                        case "Mobile Coverage": //"mobilestatus":
                            var m = MapShed.Mobile.m3G;
                            var dVal = m.indoor == true && m.outdoor == true ? "3G - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "3G - Outdoor Only" : m.indoor == true && m.outdoor == false ? "3G - Indoor Only" : "3G - No coverage";
                            var dCls = m.indoor == true && m.outdoor == true ? "ccmsGreen" : m.indoor == false && m.outdoor == true ? "ccmsOrange" : m.indoor == true && m.outdoor == false ? "ccmsOrange" : "ccmsRed";
                            MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";

                            if (dCls == "ccmsRed") {
                                $("#vha-sc-3G-IO .vha-sc-coverageStatus").addClass("CSRed");
                                $("#vha-sc-3G-IO-mobile").text(dVal);
                            } else if (dCls == "ccmsOrange") {
                                $("#vha-sc-3G-IO .vha-sc-coverageStatus").addClass("CSOrange");
                                $("#vha-sc-3G-IO-mobile").text(dVal);
                            } else {
                                $("#vha-sc-3G-IO .vha-sc-coverageStatus").addClass("CSGreen");
                                $("#vha-sc-3G-IO-mobile").text(dVal);
                            }

                            m = MapShed.Mobile.m4G;
                            var dVal = m.indoor == true && m.outdoor == true ? "4G - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "4G - Outdoor Only" : m.indoor == true && m.outdoor == false ? "4G - Indoor Only" : "4G - No coverage";
                            var dCls = m.indoor == true && m.outdoor == true ? "ccmsGreen" : m.indoor == false && m.outdoor == true ? "ccmsOrange" : m.indoor == true && m.outdoor == false ? "ccmsOrange" : "ccmsRed";
                            MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";
                            if (dCls == "ccmsRed") {
                                $("#vha-sc-4G-IO .vha-sc-coverageStatus").addClass("CSRed");
                                $("#vha-sc-4G-IO-mobile").text(dVal);
                            } else if (dCls == "ccmsOrange") {
                                $("#vha-sc-4G-IO .vha-sc-coverageStatus").addClass("CSOrange");
                                $("#vha-sc-4G-IO-mobile").text(dVal);
                            } else {
                                $("#vha-sc-4G-IO .vha-sc-coverageStatus").addClass("CSGreen");
                                $("#vha-sc-4G-IO-mobile").text(dVal);
                            }

                            m = MapShed.Mobile.m5G;
                            var dVal = m.indoor == true && m.outdoor == true ? "5G - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "5G - Outdoor Only" : m.indoor == true && m.outdoor == false ? "5G - Indoor Only" : "5G - No coverage";
                            var dCls = m.indoor == true && m.outdoor == true ? "ccmsGreen" : m.indoor == false && m.outdoor == true ? "ccmsOrange" : m.indoor == true && m.outdoor == false ? "ccmsOrange" : "ccmsRed";
                            MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";
                            if (dCls == "ccmsRed") {
                                $("#vha-sc-5G-O .vha-sc-coverageStatus").addClass("CSRed");
                                $("#vha-sc-5G-O-mobile").text(dVal);
                            } else if (dCls == "ccmsOrange") {
                                $("#vha-sc-5G-O .vha-sc-coverageStatus").addClass("CSOrange");
                                $("#vha-sc-5G-O-mobile").text(dVal);
                            } else {
                                $("#vha-sc-5G-O .vha-sc-coverageStatus").addClass("CSGreen");
                                $("#vha-sc-5G-O-mobile").text(dVal);
                            }

                            m = MapShed.Mobile.m5GNSA;
                            var dVal = m.indoor == true && m.outdoor == true ? "5G NSA - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "5G NSA - Outdoor Only" : m.indoor == true && m.outdoor == false ? "5G NSA - Indoor Only" : "5G NSA - No coverage";
                            var dCls = m.indoor == true && m.outdoor == true ? "ccmsGreen" : m.indoor == false && m.outdoor == true ? "ccmsOrange" : m.indoor == true && m.outdoor == false ? "ccmsOrange" : "ccmsRed";
                            MapShed.FWA.f4G.is4G == true ? "ccmsGreen" : "ccmsRed";
                            if (dCls == "ccmsRed") {
                                $("#vha-sc-5GNSA-NC .vha-sc-coverageStatus").addClass("CSRed");
                                $("#vha-sc-5GNSA-NC-mobile").text(dVal);
                            } else if (dCls == "ccmsOrange") {
                                $("#vha-sc-5GNSA-NC .vha-sc-coverageStatus").addClass("CSOrange");
                                $("#vha-sc-5GNSA-NC-mobile").text(dVal);
                            } else {
                                $("#vha-sc-5GNSA-NC .vha-sc-coverageStatus").addClass("CSGreen");
                                $("#vha-sc-5GNSA-NC-mobile").text(dVal);
                            }

                            break;
                        }

                    });

                    var nwkmsg = "";
                    if (s4G == true || (s5G == true || s5Gnsa == true))
                        nwkmsg = "";
                    else
                        nwkmsg = "";
                    // coverage check end
                    var sInterfaceCallBS = "Workflow Process Manager";
                    var WFProcessName = "VHA Generic VBC";
                    var BOMap = "VHA VBC Generic";
                    var BO = "VHA VBC Generic";
                    var BCMap = "List Of Values";
                    var BC = "VF Transaction Settings";
                    var sIntCallInputs = SiebelApp.S_App.NewPropertySet();
                    var sIntCallOutputs = SiebelApp.S_App.NewPropertySet();
                    var ser = SiebelApp.S_App.GetService(sInterfaceCallBS);

                    sIntCallInputs.SetProperty("Service Name", sInterfaceCallBS);
                    sIntCallInputs.SetProperty("Method Name", "Run Process");
                    sIntCallInputs.SetProperty("ProcessName", WFProcessName);
                    sIntCallInputs.SetProperty("BusObjectMap", BOMap);
                    sIntCallInputs.SetProperty("BusObject", BO);
                    sIntCallInputs.SetProperty("BusCompMap", BCMap);
                    sIntCallInputs.SetProperty("BusComp", BC);
                    sIntCallInputs.SetProperty("ManualSearch", 'Y');
                    sIntCallInputs.SetProperty("TransactionName", "VHA NBN Query Address");
                    sIntCallInputs.SetProperty("TransactionType", "VBC_QUERY");
                    sIntCallInputs.SetProperty("LOVType", "VHA_NBN_TOUCHPOINT");

                    sIntCallInputs.SetProperty("Value", "VHANBNAddressMapQASNewCustomer");
                    sIntCallInputs.SetProperty("PropSet1", selectedAddress.locality_name);
                    sIntCallInputs.SetProperty("PropSet2", selectedAddress.streetName);
                    sIntCallInputs.SetProperty("PropSet3", selectedAddress.addressStreetType);
                    sIntCallInputs.SetProperty("PropSet4", selectedAddress.buildingName);
                    sIntCallInputs.SetProperty("PropSet5", selectedAddress.unitType);
                    sIntCallInputs.SetProperty("PropSet6", selectedAddress.unitNumber);
                    sIntCallInputs.SetProperty("PropSet7", selectedAddress.sBuildingNumber);
                    sIntCallInputs.SetProperty("PropSet8", selectedAddress.postcode);
                    sIntCallInputs.SetProperty("PropSet9", selectedAddress.state_territory);
                    sIntCallInputs.SetProperty("PropSet10", "");
                    sIntCallInputs.SetProperty("PropSet11", "");
                    sIntCallInputs.SetProperty("PropSet12", "");
                    sIntCallInputs.SetProperty("PropSet13", "");
                    sIntCallInputs.SetProperty("PropSet14", "");
                    sIntCallInputs.SetProperty("PropSet15", "");
                    sIntCallInputs.SetProperty("PropSet16", "");

                    var ser = SiebelApp.S_App.GetService("VF BS Process Manager");
                    //sIntCallInputs = SiebelApp.S_App.NewPropertySet();
                    sIntCallInputs.SetProperty("Service Name", "VHA Sales Calculator BS");
                    sIntCallInputs.SetProperty("Method Name", "VHAOneSQRESTAPI");
                    sIntCallInputs.SetProperty("PropSet27", "XYZ");
                    sIntCallInputs.SetProperty("PropSet26", "Addr");
                    sIntCallInputs.SetProperty("PropSet10", "");
                    sIntCallInputs.SetProperty("PropSet23", selectedAddress.address_identifier);
                    sIntCallInputs.SetProperty("PropSet24", selectedAddress.latitude);
                    sIntCallInputs.SetProperty("PropSet25", selectedAddress.longitude);
                    var ExistAddrOutputsResp = ser.InvokeMethod("Run Process", sIntCallInputs);

                    $('.resultfordividertop').show(); // added by vinay
                    $('.coveragecheckresultscontainer').show(); // added by vinay
                    $('#mobileresultfound').addClass('displaynone'); // added by vinay
                    $('#fixedwirelessresultfound').addClass('displaynone'); // added by vinay
                    $("#step2divider").addClass("displaynone");
                    $(".resultforcontainerparent").removeClass("displaynone");
                    //Mobile//
                    $("#mobileinitailtext").addClass("displaynone");
                    $(".Mobilecoverageresultcontainer").removeClass("displaynone");
                    //Fixed//
                    $("#fixedinitailtext").addClass("displaynone");
                    $(".fixedcoverageresultcontainer").removeClass("displaynone");
                    //FixedWirelsess//
                    $("#fixedwirelessinitailtext").addClass("displaynone");
                    $(".fixedwirelesscoverageresultcontainer").removeClass("displaynone");
                    $('#resultforvalue').text(selectedBA);

                    $('#servClass').text(ExistAddrOutputsResp.childArray[0].propArray.ServiceClass);
                    $('#Techval').text(ExistAddrOutputsResp.childArray[0].propArray.AccessTech);
                    var CustNBN = ExistAddrOutputsResp.childArray[0].propArray.CustNBN;
                    var NewDevlop = ExistAddrOutputsResp.childArray[0].propArray.NBNCharge;
                    PriorityNetwork = ExistAddrOutputsResp.childArray[0].propArray.PriorityNetwork;
                    var NBNAddress = ExistAddrOutputsResp.childArray[0].propArray.NBNAddress;
                    var NBNAvlWholeSaler = ExistAddrOutputsResp.childArray[0].propArray.NBNAvlWholeSaler;
                    Technologytype = ExistAddrOutputsResp.childArray[0].propArray.AccessTech;
                    var LocID = ExistAddrOutputsResp.childArray[0].propArray.LocID;
                    var FiberAvail = ExistAddrOutputsResp.childArray[0].propArray.FibreConnectServiceable;
                    Maxattainablespeed = ExistAddrOutputsResp.childArray[0].propArray.OneSQMAS;
                    var ServiceClass = ExistAddrOutputsResp.childArray[0].propArray.ServiceClass;
                    if (ExistAddrOutputsResp.childArray[0].propArray.CustNBN == "Yes") {
                        $('#fixedAvailable').text("Fixed connection is available");
                    } else {
                        $('#fixedAvailable').text("Fixed connection is not available");
                    }

                    $('#preferredwholesaler').text(PriorityNetwork);
                    $('#preferredwholesalerfx').text(PriorityNetwork);
                    $('#serviceClass').text(ServiceClass);
                    $('#serviceClassfx').text(ServiceClass);
                    if (PriorityNetwork === "NBN") {
                        $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`); //added by vinay kumar
                        $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`);
                        $('.fixednbndetails').text(PriorityNetwork + " details");
                        $('.fixnbndetails').text(PriorityNetwork + " details");
                    } else if (PriorityNetwork === "VISION") {
                        $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`); //added by vinay kumar
                        $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`);
                        $('.fixednbndetails').text(PriorityNetwork + " details");
                        $('.fixnbndetails').text(PriorityNetwork + " details");
                    } else if (PriorityNetwork === "OPTICOMM") {

                        $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`); //added by vinay kumar


                        $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSGreen' id='statusActive'></span><span class ='networkAvail'>${PriorityNetwork} - Available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div></div>`);
                        $('.fixednbndetails').text(PriorityNetwork + " details");
                        $('.fixnbndetails').text(PriorityNetwork + " details");
                    } else {
                        $("#fixedwirednbn").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`); //added by vinay kumar
                        $("#fixedwireddeatail").html(`<div class="vha-lozge-container"><div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>NBN - Not available</span></div> <div class="vha-item"><span class='CSRed' id='statusActive'></span><span class ='networkAvail'>Vision - Not available</span></div></div>`);
                        $('.fixednbndetails').hide();
                        $('.fixnbndetails').hide();
                    }
                    const existAddress = document.getElementById('selectwholesaler');
                    existAddress.innerHTML = '';
                    const opt = document.createElement('option');
                    opt.value = "";
                    opt.text = "Select";
                    opt.setAttribute('disabled', 'true');
                    opt.setAttribute('selected', 'true');
                    opt.setAttribute('hidden', 'true');
                    opt.setAttribute('required', 'true');
                    existAddress.appendChild(opt);
                    const opt1 = document.createElement('option');
                    opt1.value = PriorityNetwork;
                    opt1.text = PriorityNetwork;
                    existAddress.appendChild(opt1);
                    $('#internetlocationID').text(LocID);
                    $('#internetlocationIDfx').text(LocID);
                    if (NewDevlop != "" && NewDevlop != null) {
                        $('#newdevelopment').text('$' + NewDevlop);
                        $('#newdevelopmentfx').text('$' + NewDevlop);
                    } else {
                        $('#newdevelopment').text(NewDevlop);
                        $('#newdevelopmentfx').text(NewDevlop);
                    }
                    $('#technologytype').text(Technologytype);
                    $('#technologytypefx').text(Technologytype);
                    $('#maxattainablespeed').text(Maxattainablespeed);
                    $('#maxattainablespeedfx').text(Maxattainablespeed);
                    $('#fibreupgrade').text(FiberAvail);
                    $('#fibreupgradefx').text(FiberAvail);
                    coveragecheckstatus = "Done";
                    $('#fixedresultfound').addClass('displaynone'); //added by vinay kumar
                    $(".vha-fixed-result-container").removeClass("displaynone"); // vinay: for fixed
                    $(".vha-coverage-address-fx").addClass("displaynone"); // vinay: for fixed
                    $('#fixedcoveragecheckaddress').text(selectedBA); // vinay: for fixed
                    fixedPlansRendering(); //fixedplans - dhana
                }
            }

            return DFASalesCalculatorSSJViewPR;
        }
            ());
        return "SiebelAppFacade.DFASalesCalculatorSSJViewPR";
    })
}