// SHOW MODAL
function show(id){
  document.getElementById(id).style.display="flex";
}

// HIDE MODAL
function hide(id){
  document.getElementById(id).style.display="none";
}

/* ===== PROJECT BUTTON FUNCTIONS ===== */
function openES(){ show("web"); }
function openMM(){ show("multiMM"); }
function openAP(){ show("ml"); }
function openCW(){ show("media"); }

/* ===== CLOSE BUTTONS ===== */
function closeMM(){ hide("multiMM"); }
function closeModal(id){ hide(id); }

/* ===== CLICK OUTSIDE MODAL TO CLOSE ===== */
window.onclick = function(e){
  document.querySelectorAll(".modal").forEach(modal=>{
    if(e.target === modal){
      modal.style.display="none";
    }
  });
};