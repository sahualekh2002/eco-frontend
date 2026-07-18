"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditBannerPage() {

  const { id } = useParams();
  const router = useRouter();

  const [title,setTitle] = useState("");
  const [subtitle,setSubtitle] = useState("");
  const [buttonText,setButtonText] = useState("");
  const [buttonLink,setButtonLink] = useState("");
  const [status,setStatus] = useState(1);

  const [oldImage,setOldImage] = useState("");
  const [image,setImage] = useState(null);

  const [loading,setLoading] = useState(false);


  useEffect(()=>{

    if(id){
      fetchBanner();
    }

  },[id]);


  const fetchBanner = async()=>{

    try{

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/banners/${id}`
      );

      const data = await res.json();

      const banner = data.banner || data;


      setTitle(banner.title);
      setSubtitle(banner.subtitle);
      setButtonText(banner.button_text);
      setButtonLink(banner.button_link);
      setStatus(banner.status);
      setOldImage(banner.image);


    }catch(error){

      console.log(error);

    }

  };


  const updateBanner = async(e)=>{

    e.preventDefault();

    setLoading(true);


    const formData = new FormData();


    formData.append("title",title);
    formData.append("subtitle",subtitle);
    formData.append("button_text",buttonText);
    formData.append("button_link",buttonLink);
    formData.append("status",status);


    if(image){
      formData.append("image",image);
    }


    try{

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/banners/${id}`,
        {
          method:"PUT",
          body:formData
        }
      );


      const data = await res.json();


      alert(data.message || "Banner Updated");


      router.push("/banners");


    }catch(error){

      console.log(error);
      alert("Update failed");

    }


    setLoading(false);

  };



return (

<div className="container py-4">

<div className="card shadow">

<div className="card-header">
<h3>Edit Banner</h3>
</div>


<div className="card-body">


<form onSubmit={updateBanner}>


<div className="mb-3">

<label>Current Image</label>

<br/>

<img
src={`${process.env.NEXT_PUBLIC_API_URL}/uploads/${oldImage}`}
style={{
width:"200px",
height:"100px",
objectFit:"cover"
}}
/>

</div>



<div className="mb-3">

<label>Change Image</label>

<input
type="file"
className="form-control"
onChange={(e)=>setImage(e.target.files[0])}
/>

</div>



<div className="mb-3">

<label>Title</label>

<input
className="form-control"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

</div>



<div className="mb-3">

<label>Subtitle</label>

<textarea
className="form-control"
value={subtitle}
onChange={(e)=>setSubtitle(e.target.value)}
/>

</div>



<div className="mb-3">

<label>Button Text</label>

<input
className="form-control"
value={buttonText}
onChange={(e)=>setButtonText(e.target.value)}
/>

</div>



<div className="mb-3">

<label>Button Link</label>

<input
className="form-control"
value={buttonLink}
onChange={(e)=>setButtonLink(e.target.value)}
/>

</div>



<div className="mb-3">

<label>Status</label>

<select
className="form-select"
value={status}
onChange={(e)=>setStatus(e.target.value)}
>

<option value="1">
Active
</option>

<option value="0">
Inactive
</option>

</select>

</div>



<button
className="btn btn-primary"
disabled={loading}
>

{
loading ? "Updating..." : "Update Banner"
}

</button>


<button
type="button"
className="btn btn-secondary ms-2"
onClick={()=>router.push("/banners")}
>

Cancel

</button>


</form>


</div>

</div>

</div>

);


}