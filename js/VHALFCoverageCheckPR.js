if (typeof(SiebelAppFacade.VHALFCoverageCheckPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.VHALFCoverageCheckPR");
    define("siebel/custom/VHALFCoverageCheckPR", ["siebel/viewpr", "siebel/custom/VHASSJValidations"],
        function() {
            SiebelAppFacade.VHALFCoverageCheckPR = (function() {

                function VHALFCoverageCheckPR(pm) {
                    SiebelAppFacade.VHALFCoverageCheckPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(VHALFCoverageCheckPR, SiebelAppFacade.ViewPR);

                VHALFCoverageCheckPR.prototype.Init = function() {
                    SiebelAppFacade.VHALFCoverageCheckPR.superclass.Init.apply(this, arguments);
                }

                var appletId;
                var covResult = [];
                var primaryAddress = "",
                    mapURL = "";
                var coverageMap = {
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
                    }
                };

                var finalOut = {
                    mobileStatus: {},
                    fwaStatus: {}
                };

                function coverageCheckMobile() {

                    appletId = SiebelApp.S_App.GetActiveView().GetAppletMap()["VF SSJ Mobile Coverage check Applet"].GetFullId();
                    appletId = "s_" + appletId + "_div";

                    var html = `<div class="CCPaddress">
                                    <span class="label">Primary address</span>
                                    <span class="val"></span>
                                    <span class="seachAddress">
                                    	<img src="images\\custom\\search-icon.svg" alt="Search Icon">
                                        <input type="text" id="anotherAddress" placeholder="Search another address">
                                    </span>
                                    <div class="discussed">
                                        <input type="checkbox" id="discussed_coverage" aria-labelledby = "discussed_coverage" name="discussed_coverage" value="">
                                        <span id="discussed_coverage" title="Required Field" aria-label="Required Field"><img src="images/icon_req.gif" alt="Required Field" align="top" border="0" id="discussed_coverage">Discussed coverage check with customer</span>
                                    </div>
                                </div>
                                <hr style="border: 1px solid #ccc;">
                                <div class="CCMobileCoverage">
                                    <h1>Mobile coverage results</h1>
                                    <div class="coverages"></div>
                                    <div class="Coverage_MAP">
                                        <a href="#" target="_blank">View coverage Map URL</a>
                                    </div>
                                    <div class="ccnote"><span>Note: The coverage map URL will expire 20s after being generated. Please generate if required.</span></div>
                                </div>`;

                    $("#" + appletId).find(".vha-sfj-Editbtns").after(html);
                    $("#" + appletId).find(".FormGridExist").hide();
					
					
					$("input[id='discussed_coverage']").off('change').on('change', function(){
						$(this).val($(this).prop('checked') ? 'Y' : '');
					});
                }

                function findCoverageCheck() {
                    var sessionId = $("#VHASessionApplet").find("input[aria-label='Session Id:']").val();
                    var ch1, ch2, tNode;
                    var resultSet, sblMsg;
                    var sBS = SiebelApp.S_App.GetService("Workflow Process Manager");
                    var sInp = SiebelApp.S_App.NewPropertySet();
                    var sOut = SiebelApp.S_App.NewPropertySet();
                    sInp.SetProperty("ProcessName", "SSJ Addr Coverage Check");
                    sInp.SetProperty("Asset Id", sessionId);
                    sOut = sBS.InvokeMethod("RunProcess", sInp);
                    resultSet = sOut.GetChildByType("ResultSet");
                    sblMsg = resultSet.GetChildByType("SiebelMessage");

                    ch1 = sblMsg.GetChild(0);
                    if (ch1 != undefined && ch1 != null)
                        ch2 = ch1.GetChild(0);

                    if (ch2 != undefined && ch2 != null)
                        tNode = ch2.GetChild(0);

                    (tNode.childArray).forEach(function(child, index) {
                        covResult.push(child.propArray);
                    });

                    const siteArray = [...new Set(covResult.map(x => x.Site))];

                    var addressRecord = covResult.filter(item => {
                        return (item['Site'] || '').trim() === 'log' && (item['Coverage Type'] || '').trim() === 'address';
                    });
                    primaryAddress = addressRecord[0]['Planned Note'];

                    mapURL = ch2.GetProperty("Map URL");

                    siteArray.forEach(function(item1, index) {
                        var ntwArray = covResult.filter(item => {
                            return (item.Site || '').trim() === item1;
                        });

                        ntwArray.forEach(function(item2, index) {
                            var key = item2["Coverage Type"];
                            var value = item2["Planned Note"];

                            switch (item1) {
                                case "mobileStatus":
                                    switch (key) {
                                        case "is5Gindoor":
                                            coverageMap.Mobile.m5G.indoor = value == "true" ? true : false;
                                            break;
                                        case "is5Goutdoor":
                                            coverageMap.Mobile.m5G.outdoor = value == "true" ? true : false;
                                            break;
                                        case "is5GindoorNsa":
                                            coverageMap.Mobile.m5GNSA.indoor = value == "true" ? true : false;
                                            break;
                                        case "is5GoutdoorNsa":
                                            coverageMap.Mobile.m5GNSA.outdoor = value == "true" ? true : false;
                                            break;
                                        case "is5GindoorSa":
                                            coverageMap.Mobile.m5GSA.indoor = value == "true" ? true : false;
                                            break;
                                        case "is5GoutdoorSa":
                                            coverageMap.Mobile.m5GSA.outdoor = value == "true" ? true : false;
                                            break;
                                        case "is4Gindoor":
                                            coverageMap.Mobile.m4G.indoor = value == "true" ? true : false;
                                            break;
                                        case "is4Goutdoor":
                                            coverageMap.Mobile.m4G.outdoor = value == "true" ? true : false;
                                            break;
                                        case "is4GindoorNsa":
                                            coverageMap.Mobile.m4GNSA.indoor = value == "true" ? true : false;
                                            break;
                                        case "is4GoutdoorNsa":
                                            coverageMap.Mobile.m4GNSA.outdoor = value == "true" ? true : false;
                                            break;
                                        case "is4GindoorSa":
                                            coverageMap.Mobile.m4GSA.indoor = value == "true" ? true : false;
                                            break;
                                        case "is4GoutdoorSa":
                                            coverageMap.Mobile.m4GSA.outdoor = value == "true" ? true : false;
                                            break;
                                        case "is3Gindoor":
                                            coverageMap.Mobile.m3G.indoor = value == "true" ? true : false;
                                            break;
                                        case "is3Goutdoor":
                                            coverageMap.Mobile.m3G.outdoor = value == "true" ? true : false;
                                            break;
                                    }
                                    break;
                                default:
                                    break;
                            }
                        });
                        switch (item1) {
                            case "mobileStatus":
                                var m = coverageMap.Mobile.m3G;
                                var dVal = m.indoor == true && m.outdoor == true ? "3G - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "3G - Outdoor Only" : m.indoor == true && m.outdoor == false ? "3G - Indoor Only" : "3G - No coverage";
                                var dCls = m.indoor == true && m.outdoor == true ? "ccssjGreen" : m.indoor == false && m.outdoor == true ? "ccssjOrange" : m.indoor == true && m.outdoor == false ? "ccssjOrange" : "ccssjRed";

                                finalOut[item1][dVal] = dCls;

                                m = coverageMap.Mobile.m4G;
                                var dVal = m.indoor == true && m.outdoor == true ? "4G - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "4G - Outdoor Only" : m.indoor == true && m.outdoor == false ? "4G - Indoor Only" : "4G - No coverage";
                                var dCls = m.indoor == true && m.outdoor == true ? "ccssjGreen" : m.indoor == false && m.outdoor == true ? "ccssjOrange" : m.indoor == true && m.outdoor == false ? "ccssjOrange" : "ccssjRed";

                                finalOut[item1][dVal] = dCls;

                                m = coverageMap.Mobile.m5G;
                                var dVal = m.indoor == true && m.outdoor == true ? "5G - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "5G - Outdoor Only" : m.indoor == true && m.outdoor == false ? "5G - Indoor Only" : "5G - No coverage";
                                var dCls = m.indoor == true && m.outdoor == true ? "ccssjGreen" : m.indoor == false && m.outdoor == true ? "ccssjOrange" : m.indoor == true && m.outdoor == false ? "ccssjOrange" : "ccssjRed";

                                finalOut[item1][dVal] = dCls;

                                m = coverageMap.Mobile.m5GNSA;
                                var dVal = m.indoor == true && m.outdoor == true ? "5G NSA - Indoor & Outdoor" : m.indoor == false && m.outdoor == true ? "5G NSA - Outdoor Only" : m.indoor == true && m.outdoor == false ? "5G NSA - Indoor Only" : "5G NSA - No coverage";
                                var dCls = m.indoor == true && m.outdoor == true ? "ccssjGreen" : m.indoor == false && m.outdoor == true ? "ccssjOrange" : m.indoor == true && m.outdoor == false ? "ccssjOrange" : "ccssjRed";

                                finalOut[item1][dVal] = dCls;
                                break;
                        }
                    });
                }

                VHALFCoverageCheckPR.prototype.ShowUI = function() {
                    SiebelAppFacade.VHALFCoverageCheckPR.superclass.ShowUI.apply(this, arguments);
                    coverageCheckMobile(); //create applet placeholders
                    findCoverageCheck(); //find the data to display 
                    var finalHtml = "";
                    for (var section in finalOut) {
                        for (var key in finalOut[section]) {
                            var value = finalOut[section][key];
                            var html = "<div class='" + value + "' id = '" + section + "'><span>" + key + "</span></div>";
                            finalHtml = finalHtml + html;
                        }
                    }
                    $("#" + appletId + " .coverages").append(finalHtml); //Adding coverage results
                    $("#" + appletId + " .CCPaddress").find("span.val").text(primaryAddress); //Adding primary address
                    $("#" + appletId + " .Coverage_MAP a").attr("href", mapURL); //Adding map URL 
                }

                VHALFCoverageCheckPR.prototype.BindData = function(bRefresh) {
                    SiebelAppFacade.VHALFCoverageCheckPR.superclass.BindData.apply(this, arguments);
                }

                VHALFCoverageCheckPR.prototype.BindEvents = function() {
                    SiebelAppFacade.VHALFCoverageCheckPR.superclass.BindEvents.apply(this, arguments);
                }

                VHALFCoverageCheckPR.prototype.EndLife = function() {
                    SiebelAppFacade.VHALFCoverageCheckPR.superclass.EndLife.apply(this, arguments);
                }

                return VHALFCoverageCheckPR;
            }());
            return "SiebelAppFacade.VHALFCoverageCheckPR";
        })
}