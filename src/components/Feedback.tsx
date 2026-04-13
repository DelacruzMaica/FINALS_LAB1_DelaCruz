import { useState } from "react";

const Feedback:React.FC = () =>{
    const [formData, setFormData] = useState({
        studentName:"",
        course: "",
        rating:"",
        comments:"",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.studentName || !formData.course || !formData.rating || !formData.comments) {
            alert("All field must be completed.")
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, rating: Number(formData.rating) }),
            });

            const data = await res.json();
            alert(data.message);

            setFormData({
                studentName:"",
                course:"",
                rating:"",
                comments:"",
            })

        }catch(error){
            console.error(error);
            alert("Error Feedback");
        }
    }
    return(
         <form onSubmit={handleSubmit}>
            <div>
                <label>Student Name:</label>
                <input type="text"
                name="studentName"
                value={formData.studentName}
                onChange = {handleChange}
                /> 
            </div>

            <div>
                <label>Course:</label>
                <select name="course" value={formData.course} onChange={(e)=> setFormData({...formData, course: e.target.value})}>
                    <option value = "">Select a Course</option>
                    <option value = "BSIT">BSIT</option>
                    <option value = "BSCS">BSCS</option>
                    <option value = "BSCpE">BSCpE</option>
                </select>
            </div>

            <div>
                <label>Rating:</label>
                {[1,2,3,4,5].map((num)=>(
                    <label key={num}>
                        <input type="radio"
                        name = "rating"
                        value = {num}
                        checked = {formData.rating === num.toString()}
                        onChange={(e) => setFormData({...formData, rating: e.target.value})}
                        />
                        {num}
                    </label>
                ))}
            </div>

            <div>
                <label>Comments:</label>
                <textarea
                name = "comments"
                value={formData.comments}
                onChange = {(e) => setFormData({...formData, comments: e.target.value})}
                />
            </div>

            <button type="submit">Submit Feedback</button>

         </form>
    )
}


export default Feedback;