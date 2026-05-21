function checkSpecialChar(fieldName, fieldValue) {
    var msg = "";
    var hasSpecialChar = /[^a-zA-Z0-9\s'-]/.test(fieldValue);
    if (hasSpecialChar)
        msg = fieldName + " is having special character.Please remove the special character to save the record successfully";
    return msg;
}

function showError(ele, msg, id) {
    var errorHtml = "<p id = '" + id + "' style='color:red'>" + msg + "</p>";

    if (id == "ssj-emp-dur-yr_Label_Hd") {
        $(".FormItemVertical.ssj-cr-chk-emp-dur-res-mon").before(errorHtml);
    } else if (id == "vha-ssj-emp-addr-dur-yr_Label_Hd") {
        $(".FormItemVertical.vha-ssj-cr-chk-emp-addr-res").before(errorHtml);
    } else {
        $(ele).parent().find("p[id='" + id + "']").remove();
        $(ele).parent().append(errorHtml);
    }
}


function removeError(ele, id) {
    $(ele).parent().find("p[id='" + id + "']").remove();
}


function contactValidation(value, ele, areaLabbeldBy) {
    if (ele == "" || ele == null || ele == undefined) {
        ele = $(".FormItemVertical").find("span:contains('Contact Number')").parent().find('input');
        areaLabbeldBy = $(ele).attr("aria-labelledby");
        value = $(ele).val();
    }
    var msg = "";

    if (value === "") {
        msg = "Contact Number is required field.Please enter a value for the field.";
    } else if (/\s/.test(value)) {
        msg = "Contact Number must be entered with no spaces.";
    } else if (/[()]/.test(value)) {
        msg = "Contact Number must not be entered with no brackets.";
    } else if (!/^\d+$/.test(value)) {
        msg = "Contact Number must be numeric.";
    } else if (value.length !== 11) {
        msg = "Contact Number must be 11 digits.";
    } else if (!/^(612|613|614|617|618)/.test(value)) {
        msg = "Contact Number must start with 612, 613, 614, 617, or 618.";
    }
    if (msg != "")
        showError(ele, msg, areaLabbeldBy);
    else
        removeError(ele, areaLabbeldBy);
}

function emailValidation(value, ele, areaLabbeldBy) {
    if (ele == "" || ele == null || ele == undefined) {
        ele = $(".FormItemVertical").find("span:contains('Email Address')").parent().find('input');
        areaLabbeldBy = $(ele).attr("aria-labelledby");
        value = $(ele).val();
    }
    var msg = "";
    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value === "") {
        msg = "Email Address is required field.Please enter a value for the field.";
    } else if (!regexEmail.test(value)) {
        msg = "Please enter a valid email address.";
    }
    if (msg != "")
        showError(ele, msg, areaLabbeldBy);
    else
        removeError(ele, areaLabbeldBy);
}

function reValidateSpecialChar() {
    var nameFields = ["First Name", "Last Name", "Middle Name"];
    nameFields.forEach(function(field) {
        var input = $(".FormItemVertical").find("span:contains('" + field + "')").parent().find('input');
        var areaLabbeldBy = $(input).attr("aria-labelledby");
        var fieldValue = $(input).val();
        if (input.length > 0) {
            var msg = checkSpecialChar(field, fieldValue);
            if (msg != "") {
                showError(input, msg, areaLabbeldBy);
            }
        }
    });
}

function requiredValidation() {
    $('span[title="Required Field"]').each(function() {
        var id = $(this).attr('id');
        var name = $(this).text();
        if (name.trim() === "Title") {

        } else {
            var ele = $("input[aria-labelledby='" + id + "']");

            if (ele.length <= 0) {
                if (name == "Duration with employer") {
                    $("p[id='ssj-emp-dur-yr_Label_Hd']").remove();
                    ele = $("input[aria-labelledby^='VFYearswithCurrentEmployer']");
                } else if (name == "Duration at current address") {
                    $("p[id='vha-ssj-emp-addr-dur-yr_Label_Hd']").remove();
                    ele = $("input[aria-labelledby^='VFCurrentYearsatAddress']");
                }
            }

            $(ele).parent().find("p[id='" + id + "']").remove();
            if (id) {
                var fieldValue = $(ele).val();

                if (fieldValue == "" || fieldValue == null || fieldValue == undefined) {
                    var msg = name + " is required field.Please enter a value for the field.";
                    showError(ele, msg, id);
                }
            }
        }
    });
}

function validatePassportNumber(fieldValue, ele, areaLabbeldBy) {
    if (ele == "" || ele == null || ele == undefined) {
        ele = $(".FormItemVertical").find("span:contains('Passport Number')").parent().find('input');
        areaLabbeldBy = $(ele).attr("aria-labelledby");
        fieldValue = $(ele).val();
    }
    var msg = "";
    var passportRegex = /^[A-Za-z][A-Za-z0-9]{8}$/;

    if (!passportRegex.test(fieldValue)) {
        msg = "The Passport number you’ve entered is invalid. A Passport number should be 9 characters long, beginning with a letter. Please enter a valid Passport number.";
    }
    if (msg != "")
        showError(ele, msg, areaLabbeldBy);
    else
        removeError(ele, areaLabbeldBy);
}

function validateDLNumber(fieldValue, ele, areaLabbeldBy) {
    if (ele == "" || ele == null || ele == undefined) {
        ele = $(".FormItemVertical").find("span:contains('License Number')").parent().find('input');
        areaLabbeldBy = $(ele).attr("aria-labelledby");
        fieldValue = $(ele).val();
    }
    var msg = "";
    var sAlphaNumPattern = /[^A-Z0-9]/g; // Invalid characters (anything not uppercase or digit)
    var sLowercaseAlpha = /[a-z]/g; // Lowercase letters

    if (fieldValue.match(sAlphaNumPattern) || fieldValue.length > 10) {
        if (fieldValue.match(sLowercaseAlpha)) {
            msg = "Driver's Licence Number should not contain Lowercase";
        } else {
            msg = "The Driver’s Licence number you’ve entered is invalid. A valid Driver’s Licence number should be up to 10 characters. Please enter a valid Driver’s Licence number.";
        }
    }
    if (msg != "")
        showError(ele, msg, areaLabbeldBy);
    else
        removeError(ele, areaLabbeldBy);
}

function checkRecordCount(appletName) {
    var appletMap = SiebelApp.S_App.GetActiveView().GetAppletMap()[appletName];
    var pm = appletMap.GetPModel();
    var recCount = pm.Get("GetRecordSet").length;
    if (recCount > 0)
        return true;
    else
        return false;
}

//Kovid: Added for Credit Check phone validation
function creditCheckphValidation(value, ele, areaLabbeldBy) {
    if (ele == "" || ele == null || ele == undefined) {
        ele = $(".FormItemVertical").find("span:contains('Employee contact number')").parent().find('input');
        areaLabbeldBy = $(ele).attr("aria-labelledby");
        value = $(ele).val();
    }
    var msg = "";
    if (!/^(1800|13|02|04|612|613|614|617|618|6118|6113)/.test(value)) {
        msg = "VF Employer Contact Phone must be starting with digits 1800, 13, 02, 04, 612, 613, 614, 617, 618 , 6118 or 6113 for Work phone or Employer contact number";
    }
    if (msg != "")
        showError(ele, msg, areaLabbeldBy);
    else
        removeError(ele, areaLabbeldBy);
}