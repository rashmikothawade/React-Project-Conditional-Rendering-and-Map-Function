
function MapFunction() {

    let numarr=[4,3,2,7,5,8,1,9];

    let strarr=["Rashmi","Aarti","Gauri","Vaishnavi"];

    let Students=[
        {rollno:1,name:"Rashmi",address:{city:"Mumbai",state:"Maharashtra"},education:"BTech",specialization:"Computer Engineering"},
        {rollno:2,name:"Aarti",address:{city:"Amravati",state:"Maharashtra"},education:"BTech",specialization:"Electronics Engineering"},
        {rollno:3,name:"Vaishnavi",address:{city:"Nanded",state:"Maharashtra"},education:"BCS",specialization:"Computer Science"},
        {rollno:4,name:"Gauri",address:{city:"Pune",state:"Maharashtra"},education:"BTech",specialization:"Electrical Engineering"},
        {rollno:5,name:"Sharad",address:{city:"Satana",state:"Maharashtra"},education:"MA",specialization:"Marathi Literature"},
        {rollno:6,name:"Swaraj",address:{city:"Nashik",state:"Maharashtra"},education:"BCA",specialization:"Computer Applications"},
        {rollno:7,name:"Shlok",address:{city:"Thane",state:"Maharashtra"},education:"BE",specialization:"Civil Engineering"},
        {rollno:8,name:"Vandana",address:{city:"Jalgaon",state:"Maharashtra"},education:"BCom",specialization:"Accounting"},
    ]

  return (
    <>
        <h1>Map Function</h1>

        {
           numarr.map((n,i)=><p key={i}> {i} : {n}</p>)
        }

        {
            strarr.map((s,i)=><p key={i}>{i} : {s}</p>)
        }

    <table border={1}>
        <thead>
            <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>City</th>
                <th>State</th>
                <th>Education</th>
                <th>Specialization</th>
            </tr>
        </thead>
        <tbody>{  
            Students.map((s,i)=>
            <tr key={i}>
                <td>{s.rollno}</td>
                <td>{s.name}</td>
                <td>{s.address.city}</td>
                <td>{s.address.state}</td>
                <td>{s.education}</td>
                <td>{s.specialization}</td>
            </tr>
            )
        }
        </tbody>
    </table>    
    </>

  )
}

export default MapFunction