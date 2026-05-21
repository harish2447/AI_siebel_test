if (typeof(SiebelAppFacade.VHASSJNavigationPR) === "undefined") {
    SiebelJS.Namespace("SiebelAppFacade.VHASSJNavigationPR");
    define("siebel/custom/VHASSJNavigationPR", ["siebel/jqgridrenderer"],
        function() {



            SiebelAppFacade.VHASSJNavigationPR = (function() {

                function VHASSJNavigationPR(pm) {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(VHASSJNavigationPR, SiebelAppFacade.JQGridRenderer);

                VHASSJNavigationPR.prototype.Init = function() {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.Init.apply(this, arguments);
                }

                VHASSJNavigationPR.prototype.ShowUI = function() {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.ShowUI.apply(this, arguments);
                    $("#SS_TaskUIPane").hide();

                    const tasks = {
                        "Connect Postpay": [
                            "Customer Details",
                            "ID Details",
                            "Credit check",
                            "Billing details",
                            "Coverage check",
                            "Proposition",
                            "Prepayment and sharing",
                            "Order review",
                            "Make a prepayment"
                        ]
                    };

                    var currentTask = SiebelApp.S_App.GetActiveView().GetTaskViewTitle();

                    if (currentTask != null && tasks[currentTask]) {

                        var steps = tasks[currentTask];
                        var currentStepName = SiebelApp.S_App.GetActiveView().GetTaskStepTitle();
                        var currentStepIndex = steps.indexOf(currentStepName);

                        var html = "<div id='progressBar' class='progress-container'>";

                        steps.forEach((step, index) => {
                            var circleContent = index < currentStepIndex ? '✔' : (index + 1);
                            html += `
                            <div class="step ${index < currentStepIndex ? 'completed' : ''} ${index === currentStepIndex ? 'active' : ''}">
                              <div class="circle">${circleContent}</div>
                              <div class="label" stepid="${index}" >${step}</div>
                            </div>
                          `;

                            if (index < steps.length - 1) {
                                html += `<div class="connector ${index < currentStepIndex ? 'completed' : ''}"></div>`;
                            }
                        });

                        html += `</div>`;

                        $("#VFSsjProgBar").append(html);
                      
                      //Click on the previous milestone
                        $(".step").off('click').on('click', function() {
                            var stepName = $(this).find(".label").text();
                            var stepIndex = $(this).find(".label").attr("stepid");

                            if (stepIndex < currentStepIndex) {
                                $("#SS_TaskUIPane .fancytree-title:contains('" + stepName + "')").click();
                            }

                        });

                    }
                }

                VHASSJNavigationPR.prototype.BindData = function(bRefresh) {
                    SiebelAppFacade.VHASSJNavigationPR.superclass.BindData.apply(this, arguments);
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