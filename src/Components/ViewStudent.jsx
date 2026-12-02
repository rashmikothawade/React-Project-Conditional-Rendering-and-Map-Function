
function ViewStudent() {
   
    let Student1={
        rollno:101,
        name:"Rashmi",
        Contact:8080540188,
        subjects:["Java"," SQL"," Spring"],
        marks:[85,90,88],
        image:"https://www.shutterstock.com/image-photo/closeup-portrait-young-woman-long-260nw-2852203521.jpg",
        College:{
            collegeName:"Sandip University, Nashik",
            collegeAddress:"Nashik, Maharashtra",
            branch:"Computer Science And Engineering",
            year:2025
        },
        Address:{
            pincode:423301,
            city:"Satana",
            state:"Maharashtra"
        }
    }
    let Student2={
        rollno:102,
        name:"Sakshi",
        Contact:4756873743,
        subjects:["Java"," SQL"," Spring"],
        marks:[80,88,85],
        image:"https://thumbs.dreamstime.com/b/headshot-portrait-young-woman-looking-camera-white-background-headshot-portrait-young-woman-looking-camera-white-269346914.jpg",
        College:{
            collegeName:"Sanjivani College of Engineering, Kopargaon",
            collegeAddress:"Kopargaon, Maharashtra",
            branch:"Computer Engineering",
            year:2025
        },
        Address:{
            pincode:419324,
            city:"Parali",
            state:"Maharashtra"
        }
    }
    let Student3={
        rollno:103,
        name:"Aarti",
        Contact:9876432456,
        subjects:["Java"," SQL"," Spring"],
        marks:[90,76,87],
        image:"https://www.shutterstock.com/image-photo/passport-picture-italian-woman-long-260nw-238953211.jpg",
        College:{
            collegeName:"K. K. Wagh College of Engineering, Nashik",
            collegeAddress:"Nashik, Maharashtra",
            branch:"Electonics and Telecommunication Engineering",
            year:2026
        },
        Address:{
            pincode:449675,
            city:"Amravati",
            state:"Maharashtra"
        }
    }
    let Student4={
        rollno:104,
        name:"Gauri",
        Contact:9876543211,
        subjects:["Java"," SQL"," Spring"],
        marks:[87,65,90],
        image:"https://previews.123rf.com/images/sylv1rob1/sylv1rob11902/sylv1rob1190201038/118164788-portrait-for-documents-passport-photo-of-young-female-in-natural-look.jpg",
        College:{
            collegeName:"Ghosale College of Engineering, Thane",
            collegeAddress:"Ulhasnagar, Maharashtra",
            branch:"Electrical Engineering",
            year:2024
        },
        Address:{
            pincode:456322,
            city:"Amravati",
            state:"Maharashtra"
        }
    }
    let Student5={
        rollno:105,
        name:"Sharad",
        Contact:9876543210,
        subjects:["Java"," SQL"," Spring"],
        marks:[90,88,85],
        image:"https://t3.ftcdn.net/jpg/18/02/22/70/240_F_1802227054_M5HewmHCaNpuxr8oM7WGnGeSNxbAdHjP.jpg",
        College:{
            collegeName:"Shivaji University, Kolhapur",
            collegeAddress:"Kolhapur, Maharashtra",
            branch:"Mechanical Engineering",
            year:2025
        },
        Address:{
            pincode:416001,
            city:"Kolhapur",
            state:"Maharashtra"
        }
    }
    let Student6={
        rollno:106,
        name:"Swaraj",
        Contact:9876543210,
        subjects:["Java"," SQL"," Spring"],
        marks:[85,90,88],
        image:"https://t4.ftcdn.net/jpg/00/70/19/57/240_F_70195718_HrVn5IC8MN9RIPlWdHAoFeQTziTdWb0d.jpg",
        College:{
            collegeName:"Sardar Patel University, Visnagar",
            collegeAddress:"Visnagar, Gujarat",
            branch:"Computer Science And Engineering",
            year:2025
        },
        Address:{
            pincode:384315,
            city:"Visnagar",
            state:"Gujarat"
        }
    }

     let list=[Student1,Student2,Student3,Student4,Student5,Student6];


  return (
    <>
    <div className="Student">
        <h3>Student Details</h3>
        <table id="studentTable" border={1} >
            <thead>
                <tr>
                    <th>Roll No</th>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Subjects</th>
                    <th>Marks</th>
                    <th>Image</th>
                </tr>
            </thead>
            <tbody>
                {
                    list.map((student,i) => (
                        <tr key={i}>
                            <td>{student.rollno}</td>
                            <td>{student.name}</td>
                            <td>{student.Contact}</td>
                            <td>{student.subjects.toString()}</td>
                            <td>{student.marks.toString()}</td>
                            <td><img src={student.image}></img></td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
        <h3>College Details</h3>
        <table id="collegeTable" border={1}>
            <thead>
                <tr>
                    <th>Student Name</th>
                    <th>College Name</th>
                    <th>College Address</th>
                    <th>Branch</th>
                    <th> Year </th>
                </tr>
            </thead>
            <tbody>
                {
                    list.map((student,i) => (
                        <tr key={i}>
                            <td>{student.name}</td>
                            <td>{student.College.collegeName}</td>
                            <td>{student.College.collegeAddress}</td>
                            <td>{student.College.branch}</td>
                            <td>{student.College.year}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
        <h3>Address Details</h3>
        <table border={1}>
            <thead>
                <tr>
                    <th>Pincode</th>
                    <th>city</th>
                    <th>State</th>
                </tr>
            </thead>
            <tbody>
                {
                    list.map((student,i)=>
                    <tr key={i}>
                        <td>{student.Address.pincode}</td>
                        <td>{student.Address.city}</td>
                        <td>{student.Address.state}</td>
                    </tr>)
                }
            </tbody>
        </table>
    </div>

    </>
  )
}

export default ViewStudent