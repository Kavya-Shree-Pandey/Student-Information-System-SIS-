function addStudent() {
      let name=document.getElementById("sname").value;
      let roll=document.getElementById("roll").value;
      let marks=document.getElementById("marks").value;
      let attendance=document.getElementById("attendance").value;
    
      let performance;
    
      if(marks>=80){
        performance="Good";
      }else if(marks>=50){
        performance="Average";
      }else{
        performance="Poor";
      }
    
      let students=JSON.parse(localStorage.getItem("students"))||[];
    
      students.push({
        name:name,
        roll:roll,
        marks:marks,
        attendance:attendance,
        performance:performance
      });
    
      localStorage.setItem("students",JSON.stringify(students));
       
      alert("Student Added Successfully");
    
      document.getElementById("sname").value="";
      document.getElementById("roll").value="";
      document.getElementById("marks").value="";
      document.getElementById("attendance").value="";
    }

    function gone(){
      window.location.href="view-student.html"
   }