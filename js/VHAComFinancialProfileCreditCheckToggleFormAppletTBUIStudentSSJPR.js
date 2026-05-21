if (typeof(SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR");
    define("siebel/custom/VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR", ["siebel/phyrenderer"], function () {
        SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR = (function () {
            function VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR(pm) {
                SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.superclass.constructor.apply(this, arguments);
            }
            SiebelJS.Extend(VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR, SiebelAppFacade.PhysicalRenderer);
            var pm,
            fullId,
            controls;
            VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.prototype.Init = function () {
                SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.superclass.Init.apply(this, arguments);
                pm = this.GetPM();
                fullId = pm.Get("GetFullId");
                controls = pm.Get("GetControls");
            }
            VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.prototype.ShowUI = function () {
                SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.superclass.ShowUI.apply(this, arguments);
                $(".ssj-empstat-viewdef-btn, .ssj-cr-chk-es-vd-btn").wrapAll("<div class='ssj-fulflmnt-inline-flex-gap10'></div>");
                $(".ssj-empocc-viewdef-btn, .ssj-cr-chk-occ-vd-btn").wrapAll("<div class='ssj-fulflmnt-inline-flex-gap10'></div>");
                $(".ssj-emp-dur-yr, .ssj-emp-dur-mon").wrapAll("<div class='ssj-cr-chk-emp-dts-dur'></div>");
                $('.ssj-cr-chk-emp-dts-dur').parent().prepend('<span id="ssj-emp-dur-yr_Label_Hd" title="Required Field" aria-label="Required Field"><IMG SRC="images/icon_req.gif" alt="Required Field"  align="top" border="0">Duration with employer</span>');
                $(".vha-ssj-crck-add-dur-yr, .vha-ssj-crck-add-dur-mon").wrapAll("<div class='vha-ssj-crck-emp-add-dur'></div>");
                $('.vha-ssj-crck-emp-add-dur').parent().prepend('<span id="vha-ssj-emp-addr-dur-yr_Label_Hd" title="Required Field" aria-label="Required Field"><IMG SRC="images/icon_req.gif" alt="Required Field"  align="top" border="0">Duration at current address</span>');
				$(".vha-ssj-crck-cap-c, .vha-ssj-crchk-in-us").wrapAll("<div class='vha-ssj-cr-chk-sales-dtls'></div>");
				$('[name="' + controls['CurrentAddress'].GetInputName() + '"]').parent().parent().addClass('ssj-border-none');
$('[name="' + controls['CurrentAddress'].GetInputName() + '"]').addClass('ssj-border-none');
				$('[name="' + controls['CurrentAddress'].GetInputName() + '"]').parent().find('.siebui-icon-pick').addClass('ssj-hide-icon');
$('.vha-ssj-cr-chk-per-res-op span:contains("Y")').first().text("Yes");
$('.vha-ssj-cr-chk-per-res-op span:contains("N")').first().text("No");
$('.ssj-cr-chk-prv-addr-val span').addClass('VFDisplayNone');

$('.vha-ssj-cr-chk-cur-addr-val input').parent().addClass('VFDisplayNone');
$('.VHASessionInput input[aria-labelledby="Permanent_Resident_Label_9 s_9_1_24_0_N"], .VHASessionInput span[id="s_9_1_24_0_N"]').wrapAll('<div class="vha-ssj-cr-chk-per-res-op-n"></div>');

$('.VHASessionInput input[aria-labelledby="Permanent_Resident_Label_9 s_9_1_24_0_Y"], .VHASessionInput span[id="s_9_1_24_0_Y"]').wrapAll('<div class="vha-ssj-cr-chk-per-res-op-y"></div>');
            }
            VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.prototype.BindData = function (bRefresh) {
                SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.superclass.BindData.apply(this, arguments);
		$('.vha-ssj-cr-chk-cur-addr-p').append("<div class='vha-ssj-cur-addr-pl-val'>" + pm.ExecuteMethod("GetFieldValue", controls["CurrentAddress"]) + "</div>");
            }
            VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.prototype.BindEvents = function () {
                SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.superclass.BindEvents.apply(this, arguments);
            }
            VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.prototype.EndLife = function () {
                SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR.superclass.EndLife.apply(this, arguments);
            }
            return VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR;
        }
            ());
        return "SiebelAppFacade.VHAComFinancialProfileCreditCheckToggleFormAppletTBUIStudentSSJPR";
    })
}
