if (typeof(SiebelAppFacade.VHASSJFulfillmentViewPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHASSJFulfillmentViewPR");
 define("siebel/custom/VHASSJFulfillmentViewPR", ["siebel/viewpr"],
  function () {
   SiebelAppFacade.VHASSJFulfillmentViewPR = (function () {
	//progresss bar details
	const progLine = document.getElementById("ssjprogressline");
	const progSteps = document.querySelectorAll(".progressbar-step");
	const ssjScreens = document.querySelectorAll(".ssj-page");
	let progStepNum = 0;
	let clickBack = "N";
	let validateChk = "";

    function VHASSJFulfillmentViewPR(pm) {
     SiebelAppFacade.VHASSJFulfillmentViewPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHASSJFulfillmentViewPR, SiebelAppFacade.ViewPR);

    VHASSJFulfillmentViewPR.prototype.Init = function () {
     SiebelAppFacade.VHASSJFulfillmentViewPR.superclass.Init.apply(this, arguments);
     //SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentViewPR:      Init method reached.");
    }

    VHASSJFulfillmentViewPR.prototype.ShowUI = function () {
     //SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentViewPR:      ShowUI method reached.");
     SiebelAppFacade.VHASSJFulfillmentViewPR.superclass.ShowUI.apply(this, arguments);
    }

    VHASSJFulfillmentViewPR.prototype.BindData = function (bRefresh) {
     //SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentViewPR:      BindData method reached.");
     SiebelAppFacade.VHASSJFulfillmentViewPR.superclass.BindData.apply(this, arguments);

		$(".ssj-next").on("click", () => {
			let validateChk = validationCheck();
			
			if(validateChk){
				progStepNum++;
				clickBack = "N";
				if(progStepNum < progSteps.length)
				{	updateProgStep();
					updateSsjScreens();
				}
				else{
					progStepNum = progSteps.length-1;
				}
			}
		});

		$(".ssj-back").on("click", () => {
			progStepNum--;
			clickBack = "Y";
			if(progStepNum >= 0)
			{	updateProgStep();
				updateSsjScreens();
				clickBack = "N"
			}
			else{
				progStepNum = 0;
			}
		});
    }

    VHASSJFulfillmentViewPR.prototype.BindEvents = function () {
     //SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentViewPR:      BindEvents method reached.");
     SiebelAppFacade.VHASSJFulfillmentViewPR.superclass.BindEvents.apply(this, arguments);
    }

    VHASSJFulfillmentViewPR.prototype.EndLife = function () {
     //SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentViewPR:      EndLife method reached.");
     SiebelAppFacade.VHASSJFulfillmentViewPR.superclass.EndLife.apply(this, arguments);
    }
	
	/*function declaration*/
	function updateProgStep(){
		if(clickBack === "Y"){
			progSteps[progStepNum+1].classList.remove("active-step");
		}
		else{
			progSteps[progStepNum].classList.add("active-step");
		}
	
		const progActive = document.querySelectorAll(".active-step");
		progLine.style.width = ((progStepNum) / (progSteps.length - 1)) * 100 + "%";
	}

	function updateSsjScreens(){
		if(clickBack === "Y"){
			ssjScreens[progStepNum].classList.remove("ssj-display-none");
			ssjScreens[progStepNum+1].classList.add("ssj-display-none");
		}
		else{
			ssjScreens[progStepNum].classList.remove("ssj-display-none");
			ssjScreens[progStepNum-1].classList.add("ssj-display-none");
		}
	}
	function validationCheck(){
		$(".error-caption").text("");

		const firstName = document.getElementById("firstName").value.trim();
		const lastName = document.getElementById("lastName").value.trim();
		const dob = document.getElementById("dob").value.trim();
		const contact = document.getElementById("contactNumber").value.trim();
		const email = document.getElementById("email").value.trim();

		const emailPattern = /^[^@]+@[^@]+\.[^@]+$/;
		const contactPattern = /^\d{8,15}$/;
		const dobPattern = /^\d{4}([./-])\d{2}\1\d{2}$/;
		
		let valid = true;

		if (!firstName) {
			document.getElementById("firstNameError").textContent = "First name is required";
			valid = false;
		}
		if (!lastName) {
			document.getElementById("lastNameError").textContent = "Last name is required";
			valid = false;
		}
		if (!email) {
			document.getElementById("emailError").textContent = "Email is required";
			valid = false;
		} else if (!emailPattern.test(email)) {
			document.getElementById("emailError").textContent = "Enter a valid email address";
			valid = false;
		}
		if (!contact) {
			document.getElementById("contactError").textContent = "Contact number is required";
			valid = false;
		} else if (!contactPattern.test(contact)) {
			document.getElementById("contactError").textContent = "Enter a valid contact number";
			valid = false;
		}
		if (!dob) {
			document.getElementById("dobError").textContent = "Date of birth is required";
			valid = false;
		} else if (!dobPattern.test(dob)) {
			document.getElementById("dobError").textContent = "Date of birth must be DD/MM/YYYY format";
			valid = false;
		}
		
		return(valid);
	}

    return VHASSJFulfillmentViewPR;
   }()
  );
  return "SiebelAppFacade.VHASSJFulfillmentViewPR";
 })
}