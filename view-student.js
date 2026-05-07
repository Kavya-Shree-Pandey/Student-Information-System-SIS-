const { forEach } = require("lodash");
function loadStudents(){
    let students=JSON.parse(localStorage.getItem("students"))||[];
  
    let table=document.getElementById("studentTable");
  
    //Clear old Rows
  
    table.innerHTML=`
    <tr>
          <th>Name</th>
          <th>Roll</th>
          <th>Marks</th>
          <th>Attendance</th>
          <th>Performance</th>
      </tr>
    `;
  
    students.forEach((s,index)=>{
      let row=table.insertRow();
  
      row.insertCell(0).innerText=s.name;
      row.insertCell(1).innerText=s.roll;
      row.insertCell(2).innerText=s.marks;
      row.insertCell(3).innerText=s.attendance+"%";
  
      let perfCell=row.insertCell(4);
      perfCell.innerText=s.performance;
  
      //color coding
  
      if(s.performance==="Good"){
        perfCell.classList.add("good");
      }else if(s.performance==="Average"){
        perfCell.classList.add("average");
      }else{
        perfCell.classList.add("poor");
      }
  
      //Delete Button
  
      let btn=document.createElement("button");
      btn.innerText="Delete";
      btn.onclick=function(){
        deleteStudent(index);
      };
  
      row.insertCell(5).appendChild(btn);
    });
  }
  
  function deleteStudent(index){
    let students= JSON.parse(localStorage.getItem("students"))||[];
  
    students.splice(index,1);
  
    localStorage.setItem("students",JSON.stringify(students));
  
    loadStudents()//refresh
  }
  
  //Search Student
  
  function searchStudent(){
    let input=document.getElementById("search").value.toLowerCase();
  
    let rows=document.getElementById("studentTable").rows;
  
    for(let i=1; i<rows.length;i++){
      let name=rows[i].cells[0].innerText.toLowerCase();
  
      if(name.includes(input)){
        rows[i].style.display="";
      }else{
        rows[i].style.display="none";
      }
    }
  }
  
  //Back Button
  
  function goBack(){
    window.location.href="dashboard.html"
  }
  
  function go(){
     window.location.href="add-student.html"
  }