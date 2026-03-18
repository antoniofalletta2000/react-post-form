import { useState, useEffect } from "react";
import axios from "axios"

export default function AppMain() {


    const [formData, setFormData] = useState({
        author: "",
        title: "",
        body: "",
        public: false
    })

    function handleInputChange(e) {
        const type = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: type })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        try {
            await axios({
                method: "post",
                url: "https://67c5b4f3351c081993fb1ab6.mockapi.io/api/posts",
                data: formData

            });
            alert("Inviato")
            setFormData({
                author: "",
                title: "",
                body: "",
                public: false
            })
        }
        catch (error) {
            console.error("errore invio", error);
            alert("Errore")
        }


    }




    return (
        <>
            <div className="container" onSubmit={handleSubmit}>
                <form className="p-5 d-flex flex-column gap-3">

                    <div class="form-group">
                        <label >Author</label>
                        <input type="text" className="form-control" placeholder="Type author name" name="author" value={formData.author} onChange={handleInputChange} />
                    </div>

                    <div className="form-group">
                        <label>Title</label>
                        <input type="text" className="form-control" placeholder="Title" name="title" value={formData.title} onChange={handleInputChange} />
                    </div>

                    <div>
                        <span>Body</span>
                        <textarea className="form-control" name="body" value={formData.body} onChange={handleInputChange} ></textarea>
                    </div>

                    <div className="form-group form-check">
                        <label className="form-check-label" >Public</label>
                        <input type="checkbox" className="form-check-input" name="public" checked={formData.public} onChange={handleInputChange} />
                    </div>
                    <div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </div>

                </form>
            </div>

        </>
    )
}