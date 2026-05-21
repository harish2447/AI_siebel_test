if (typeof(SiebelAppFacade.VHALFOrderReviewSSJPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.VHALFOrderReviewSSJPR");
    define("siebel/custom/VHALFOrderReviewSSJPR", ["siebel/viewpr", "siebel/custom/VHASSJValidations"],
        function() {
            SiebelAppFacade.VHALFOrderReviewSSJPR = (function() {

                function VHALFOrderReviewSSJPR(pm) {
                    SiebelAppFacade.VHALFOrderReviewSSJPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(VHALFOrderReviewSSJPR, SiebelAppFacade.ViewPR);
                var siebMsg;
                var quoteNum = "";

                //function to check if we need to display list applet or not
                function displayListApplet(propSet, container) {
                    var isDisplay = false;
                    var childExist = propSet.GetChildByType(container);
                    if (childExist) {
                        var childCount = childExist.GetChildCount();
                        if (childCount > 0)
                            isDisplay = true;
                    }
                    return isDisplay;
                }

                function getAppletId(appletMap, appletName) {
                    var applet = appletMap[appletName];
                    var appletId = "";
                    if (applet) {
                        var pm = applet.GetPModel();
                        appletId = pm.Get("GetFullId");
                        appletId = "s_" + appletId + "_div";
                    }
                    return appletId;
                }

                //function to get the entire SiebelMessage
                function getSiebelMessage(QuoteNum) {
                    var Options = {};
                    var inp = SiebelApp.S_App.NewPropertySet();
                    var out = SiebelApp.S_App.NewPropertySet();
                    //inp.SetProperty("QuoteNum", "3-27710103078");
                    inp.SetProperty("QuoteNum", QuoteNum);
                    out = VHAAppUtilities.CallBS("VF SSJ Order review Utilities BS", "GetOrderHeader", inp, Options);
                    return (out);
                }

                //function to get the HeaderContent
                function generateHeaderContent(root) {
                    var html = `<div id = "orderContent">
                    <div id="section">
                        <div class="details">
                            <div class="order-row billingAccount">
                                <div class="order-label">Billing account</div>
                                <div class="order-value">` + root.GetProperty("BillingAccount") + `</div>
                            </div>
                            <div class="order-row status">
                                <div class="order-label">Status</div>
                                <div class="order-value">` + root.GetProperty("BillingAccountStatus") + `</div>
                            </div>
                        </div>
                    </div>
                    <div id="section">
                        <div class="details">
                            <div class="order-row nextMontlyBill">
                                <div class="order-label">Next Monthly bill</div>
                                <div class="order-value">` + root.GetProperty("MonthlyBill") + `</div>
                            </div>
                            <div class="order-row dueDate">
                                <div class="order-label">Due today</div>
                                <div class="order-value">` + root.GetProperty("DueToday") + `</div>
                            </div>
                        </div>
                    </div>
                    </div>`;
                    return html;
                }

                //function to get the Info, Warning or Error block
                function generateInfoheader(block) {
                    var html = "";
                    if (block.toLowerCase().includes("Info".toLowerCase())) {
                        html = `<div class="infoContainer ` + block + `">
                        <div class="infoIcon">
                        <img src="infoIcon.svg" />
                        </div>
                        <div class="infoContent"><span></span> </div>
                        </div>`;
                    } else if (block.toLowerCase().includes("Warning".toLowerCase())) {
                        html = `<div class="warningContainer ` + block + `">
                        <div class="warningIcon">
                        <img src="warningIcon.svg" />
                        </div>
                        <div class="warningContent"><span></span> </div>
                        </div>`;
                    } else if (block.toLowerCase().includes("Error".toLowerCase())) {
                        html = `<div class="errorContainer ` + block + `">
                        <div class="errorIcon">
                        <img src="errorIcon.svg" />
                        </div>
                        <div class="errorContent"><span></span> </div>
                        </div>`;
                    }
                    return html;
                }

                //function get the button
                function generateButton() {
                    var html = `<button type='button' id="fixedContactDetails">Fixed Contact Details</button>
                    <button type='button' id="fixedOrderDetails">Fixed order details</button>
                    <button type='button' id="fixedAppntDetails">Fixed appointment details</button>`;
                    return html;
                }

                function generateOrderDetails(propSet) {
                    var orderType = propSet.GetProperty("OrderType");;
                    var MSISDN = propSet.GetProperty("MSISDN");
                    if (orderType == "Connect")
                        orderType = "New Connect";

                    var html = `<div id="orderHeader">
                    <span>` + orderType + ` | ` + MSISDN + `</span>
                    </div>`;
                    var infoHeader = generateInfoheader("OrderDetails_Info");
                    html += infoHeader;
                    html += `<div id = "buttonContainer"></div><div id="orderContent">
                    <div id="section">
                    	<div class="header">Order details</div>
                        <div class="details">
                            <div class="order-row lineItem">
                                <div class="order-label">Line item</div>
                                <div class="order-value">` + propSet.GetProperty("LineItem") + `</div>
                            </div>
                            <div class="order-row orderNum">
                                <div class="order-label">Order number</div>
                                <div class="order-value">` + propSet.GetProperty("OrderNum") + `</div>
                            </div>
                            <div class="order-row fulfilmentOrder">
                                <div class="order-label">Fulfilment order #</div>
                                <div class="order-value">` + propSet.GetProperty("FullFillOrder") + `</div>
                            </div>
                            <div class="order-row orderType">
                                <div class="order-label">Order type</div>
                                <div class="order-value">` + orderType + `</div>
                            </div>
                            <div class="order-row orderStatus">
                                <div class="order-label">Order status</div>
                                <div class="order-value">` + propSet.GetProperty("OrderStatus") + `</div>
                            </div>
                            <div class="order-row connectionDate">
                                <div class="order-label">Connection date</div>
                                <div class="order-value">` + propSet.GetProperty("ConnectionDate") + `</div>
                            </div>
                            <div class="order-row notificationMSISDN">
                                <div class="order-label">Notification MSISDN</div>
                                <div class="order-value">` + propSet.GetProperty("NotificationMSISDN") + `</div>
                            </div>
                            <div class="order-row eSIMCode">
                                <div class="order-label">eSIM confirmation code</div>
                                <div class="order-value">` + propSet.GetProperty("eSIMConfirmationCode") + `</div>
                            </div>
                            <div class="order-row promoCode">
                                <div class="order-label">Promo code</div>
                                <div class="order-value">` + propSet.GetProperty("PromoCode") + `</div>
                            </div>
                        </div>
                    </div>
                    <div id="section">
                        <div class="header">Service details</div>
                        <div class="details">
                            <div class="order-row connectionType">
                                <div class="order-label">Connection type</div>
                                <div class="order-value">` + propSet.GetProperty("ConnectionType") + `</div>
                            </div>
                            <div class="order-row propositionName">
                                <div class="order-label">Proposition</div>
                                <div class="order-value">` + propSet.GetProperty("Proposition") + `</div>
                            </div>
                            <div class="order-row planName">
                                <div class="order-label">Plan</div>
                                <div class="order-value">` + propSet.GetProperty("Plan") + `</div>
                            </div>
                            <div class="order-row paymentTerm">
                                <div class="order-label">Payment term</div>
                                <div class="order-value">` + propSet.GetProperty("PaymentTerm") + `</div>
                            </div>
                        </div>
                    </div>
                    <div id="section">
                        <div class="header">Order management</div>
                        <div class="details">
                            <div class="order-row qrCode">
                                <div class="order-label">QR code message</div>
                                <div class="order-value">` + propSet.GetProperty("QRCodeMsg") + `</div>
                            </div>
                            <div class="order-row portIn">
                                <div class="order-label">Port in</div>
                                <div class="order-value">` + propSet.GetProperty("PortIn") + `</div>
                            </div>
                            <div class="order-row SIM">
                                <div class="order-label">SIM</div>
                                <div class="order-value">` + propSet.GetProperty("SIM") + `</div>
                            </div>
                        </div>
                    </div>
                    </div>`;
                    return html;
                }

                function generateProductDetails(childPropSet) {
                    var html = `<div id="productdetails">
					<h1>Product details</h1>`;
                    var infoHeader = generateInfoheader("prodDetails_Info");
                    html += infoHeader;
                    html += `<table>
					<thead>
					<tr>
					<th class="type" col='0'>Type</th>
					<th class="product" col='1'>Product</th>
					<th class="monthlyDeviceCare" col='2'>Monthly device care</th>
					<th class="paymentTerm" col='3'>Payment term</th>
					<th class="contractAmount" col='4'>Contract amount</th>
					</tr>
					</thead>
					<tbody>` +
                        generateProductDetailsRows(childPropSet) +
                        `</tbody>
					</table>
					</div>`;
                    return html;
                }

                function generateProductDetailsRows(childPropSet) {
                    var html = "";
                    for (var i = 0; i < childPropSet.GetChildCount(); i++) {
                        var node = childPropSet.GetChild(i);
                        html += `<tr>
                        <td class="type" col='0'>` + node.GetProperty("ProductType") + `</td>
                        <td class="product" col='1'>` + node.GetProperty("ProductName") + `</td>
                        <td class="monthlyDeviceCare" col='2'>` + node.GetProperty("MonthlyDeviceCare") + `</td>
                        <td class="paymentTerm" col='3'>` + node.GetProperty("PaymentTerm") + `</td>
                        <td class="contractAmount" col='4'>` + node.GetProperty("ContractAmount") + `</td>
                        </tr>`;
                    }
                    return html;
                }

                function generateAddOn(childPropSet) {
                    var html = `<div id="AddOnSelected">
					<h1>Add ons selected</h1>`;
                    var infoHeader = generateInfoheader("AddOnDetails_Info");
                    html += infoHeader;
                    html += `<table>
					<thead>
					  <tr>
					  <th class="name" col='0'>Name</th>
					  <th class="type" col='1'>Type</th>
					  <th class="expiry" col='2'>Expiry</th>
					  <th class="activation" col='3'>Activation</th>
					  <th class="proRatedCredit" col='4'>Prorated credit</th>
					  </tr>
					</thead>
					<tbody>` +
                        generateAddOnRows(childPropSet) +
                        `</tbody>
					</table>
					</div>`;
                    return html;
                }

                function generateAddOnRows(childPropSet) {
                    var html = "";
                    for (var i = 0; i < childPropSet.GetChildCount(); i++) {
                        var node = childPropSet.GetChild(i);
                        html += `<tr>
                      <td class="name" col='0'>` + node.GetProperty("ProductName") + `</td>
                      <td class="type" col='1'>` + node.GetProperty("ProductType") + `</td>
                      <td class="expiry" col='2'>` + node.GetProperty("Expiry Date") + `</td>
                      <td class="activation" col='3'>` + node.GetProperty("Activation") + `</td>
					  <td class="proRatedCredit" col='4'>` + node.GetProperty("ProratedCredit") + `</td>
                      </tr>`;
                    }
                    return html;
                }

                function generateOfferSelected(childPropSet) {
                    var html = `<div id="OfferSelected">
						<h1>Offer selected</h1>`;
                    var infoHeader = generateInfoheader("OfferDetails_Info");
                    html += infoHeader;
                    html += `<table>
						<thead>
						  <tr>
						  <th class="offerCode" col='0'>Offer code</th>
						  <th class="offerName" col='1'>Offer name</th>
						  <th class="addOfferFlg" col='2'>Add offer flag</th>
						  <th class="coExistInd" col='3'>Co exist indicator</th>
						  <th class="offerDesc" col='4'>Offer description</th>
						  <th class="noOfService" col='5'>Number of services trigger</th>
						  <th class="mandatory" col='6'>Mandatory</th>
						  </tr>
						</thead>
						<tbody>` +
                        generateOfferSelectedRows(childPropSet) +
                        `</tbody>
						</table>
						</div>`;
                    return html;
                }

                function generateOfferSelectedRows(childPropSet) {
                    var html = "";
                    for (var i = 0; i < childPropSet.GetChildCount(); i++) {
                        var node = childPropSet.GetChild(i);
                        html += `<tr>
                      <td class="offerCode" col='0'>` + node.GetProperty("OfferCode") + `</td>
                      <td class="offerName" col='1'>` + node.GetProperty("OfferName") + `</td>
                      <td class="addOfferFlg" col='2'>` + node.GetProperty("AddOfferFlag") + `</td>
                      <td class="coExistInd" col='3'>` + node.GetProperty("CoExistIndicator") + `</td>
                      <td class="offerDesc" col='4'>` + node.GetProperty("OfferDescription") + `</td>
                      <td class="noOfService" col='5'>` + node.GetProperty("NoofServicesTrigger") + `</td>
                      <td class="mandatory" col='6'>` + node.GetProperty("MandatoryIndicator") + `</td>
                      </tr>`;
                    }
                    return html;
                }

                function generateCharges(childPropSet) {
                    var html = `<div id="charges">
                    <h1>Charges</h1>`;
                    var infoHeader = generateInfoheader("chargeDetails_Info");
                    html += infoHeader;
                    html += `<table>
                    <thead>
                      <tr>
                      <th class="chargeType" col='0'>Charge type</th>
                      <th class="description" col='1'>Description</th>
                      <th class="charge" col='2'>Charge</th>
                      <th class="discount" col='3'>Discount</th>
                      <th class="discountReason" col='4'>Discount reason</th>
                      <th class="netAmount" col='5'>Net amount</th>
                      <th class="relatedId" col='6'>Related ID</th>
                      <th class="EEF" col='7'>EEF/EUF rollover charges</th>
                      </tr>
                    </thead>
                    <tbody>` +
                        generateChargesRows(childPropSet) +
                        `</tbody>
                    </table>
                    </div>`;
                    return html;
                }

                function generateChargesRows(childPropSet) {
                    var html = "";
                    for (var i = 0; i < childPropSet.GetChildCount(); i++) {
                        var node = childPropSet.GetChild(i);
                        html += `<tr>
                      <td class="chargeType" col='0'>` + node.GetProperty("ChargeType") + `</td>
                      <td class="description" col='1'>` + node.GetProperty("Description") + `</td>
                      <td class="charge" col='2'>` + node.GetProperty("Charges") + `</td>
                      <td class="discount" col='3'>` + node.GetProperty("Discount") + `</td>
                      <td class="discountReason" col='4'>` + node.GetProperty("DiscountReason") + `</td>
                      <td class="netAmount" col='5'>` + node.GetProperty("NetAmount") + `</td>
                      <td class="relatedId" col='6'>` + node.GetProperty("RelatedID") + `</td>
                      <td class="EEF" col='7'>` + node.GetProperty("EEFCharges") + `</td>
                      </tr>`;
                    }
                    return html;
                }

                function generatePrepayment(childPropSet) {
                    var html = `<div id="prepayments">
                    <h1>Prepayments</h1>`;
                    var infoHeader = generateInfoheader("prePaymentDetails_Info");
                    html += infoHeader;
                    html += `<table>
                    <thead>
                      <tr>
                      <th class="totalPrepayment" col='0'>Total prepayment</th>
                      <th class="totalMPPPrepayment" col='1'>Total MPP prepayment</th>
                      <th class="totalAPPPrepayment" col='2'>Total APP prepayment</th>
                      </tr>
                    </thead>
                    <tbody>` +
                        generatePrepaymentRows(childPropSet) +
                        `</tbody>
                    </table>
                    </div>`;
                    return html;
                }

                function generatePrepaymentRows(childPropSet) {
                    var html = "";
                    for (var i = 0; i < childPropSet.GetChildCount(); i++) {
                        var node = childPropSet.GetChild(i);
                        html += `<tr>
                      <td class="totalPrepayment" col='0'>` + node.GetProperty("TotalPrepaymentAmount") + `</td>
                      <td class="totalMPPPrepayment" col='1'>` + node.GetProperty("TotalMPPPrepaymentAmount") + `</td>
                      <td class="totalAPPPrepayment" col='2'>` + node.GetProperty("TotalAPPPrepaymentAmount") + `</td>
                      </tr>`;
                    }
                    return html;
                }

                function shippingDetails(childPropSet) {
                    var html = ` <div id="shippingDetails">
                    <h1>Shipping details</h1>`;
                    var infoHeader = generateInfoheader("shipping_Info");
                    html += infoHeader;
                    html += `<table>
                    <thead>
                      <tr>
                      <th class="product" col='0'>Product</th>
                      <th class="type" col='1'>Type</th>
                      <th class="date" col='2'>Date</th>
                      </tr>
                    </thead>
                    <tbody>` +
                        shippingDetailsRows(childPropSet) +
                        `</tbody>
                    </table>
                    </div>`;
                    return html;
                }

                function shippingDetailsRows(childPropSet) {
                    var html = "";
                    for (var i = 0; i < childPropSet.GetChildCount(); i++) {
                        var node = childPropSet.GetChild(i);
                        html += `<tr>
                      <td class="product" col='0'>` + node.GetProperty("Product") + `</td>
                      <td class="type" col='1'>` + node.GetProperty("Type") + `</td>
                      <td class="date" col='2'>` + node.GetProperty("Date") + `</td>
                      </tr>`;
                    }
                    return html;
                }

                function getOneOrderSection(propSet) {
                    var container = `<div id="orderReviewContainer" orderId = "` + propSet.GetProperty("Id") + `" orderNum = "` + propSet.GetProperty("OrderNum") + `" msisdn = "` + propSet.GetProperty("MSISDN") + `">`;
                    container += generateOrderDetails(propSet);

                    const ListApplets = [{
                            section: "ListOfProductDetails",
                            fn: generateProductDetails
                        },
                        {
                            section: "ListOfAddOn",
                            fn: generateAddOn
                        },
                        {
                            section: "ListOfOfferSelected",
                            fn: generateOfferSelected
                        },
                        {
                            section: "ListOfCharges",
                            fn: generateCharges
                        },
                        {
                            section: "ListOfPrepayment",
                            fn: generatePrepayment
                        },
                        {
                            section: "ListOfShippingDetails",
                            fn: shippingDetails
                        }
                    ];

                    ListApplets.forEach(applet => {
                        if (displayListApplet(propSet, applet.section)) {
                            container += applet.fn(propSet.GetChildByType(applet.section));
                        }
                    });
                    return container;
                }

                VHALFOrderReviewSSJPR.prototype.Init = function() {
                    SiebelAppFacade.VHALFOrderReviewSSJPR.superclass.Init.apply(this, arguments);
                }

                VHALFOrderReviewSSJPR.prototype.ShowUI = function() {
                    SiebelAppFacade.VHALFOrderReviewSSJPR.superclass.ShowUI.apply(this, arguments);
                    quoteNum = SiebelApp.S_App.GetProfileAttr("Order Number");
                    var appletMap = SiebelApp.S_App.GetActiveView().GetAppletMap();

                    var appletId = getAppletId(appletMap, "VHA Order Review Details Applet - SSJ");

                    if (appletId != "") {
                        var mainContainer = "";
                        $("#" + appletId).append("<div id = 'mainOrderReviewContainer'></div>");

                        var root = getSiebelMessage(quoteNum);
                        siebMsg = root.GetChild(0);

                        mainContainer += generateHeaderContent(root);
                        mainContainer += generateInfoheader("mainHeader_Info");
                        mainContainer += generateInfoheader("mainHeader_Warning");
                        mainContainer += generateInfoheader("mainHeader_Error");

                        for (var i = 0; i < siebMsg.GetChildCount(); i++) {
                            mainContainer += getOneOrderSection(siebMsg.GetChild(i));
                        }

                        $("#mainOrderReviewContainer").html(mainContainer);
                        $("#mainOrderReviewContainer").find("#buttonContainer").html(generateButton());
                    }

                    var offerAppletId = getAppletId(appletMap, "VF All Offers Applet - TBUI");
                    if (offerAppletId != "")
                        $("#" + offerAppletId).hide();

                }

                VHALFOrderReviewSSJPR.prototype.BindData = function(bRefresh) {
                    SiebelAppFacade.VHALFOrderReviewSSJPR.superclass.BindData.apply(this, arguments);
                }

                VHALFOrderReviewSSJPR.prototype.BindEvents = function() {
                    SiebelAppFacade.VHALFOrderReviewSSJPR.superclass.BindEvents.apply(this, arguments);
                }

                VHALFOrderReviewSSJPR.prototype.EndLife = function() {
                    SiebelAppFacade.VHALFOrderReviewSSJPR.superclass.EndLife.apply(this, arguments);
                }

                return VHALFOrderReviewSSJPR;
            }());
            return "SiebelAppFacade.VHALFOrderReviewSSJPR";
        })
}