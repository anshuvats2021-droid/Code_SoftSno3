const Newsletter = () => {

return(

<section className="bg-blue-600 text-white py-16 mt-20">

<div className="max-w-3xl mx-auto text-center">

<h2 className="text-4xl font-bold">
Subscribe to our Newsletter
</h2>

<p className="mt-4">
Get latest tech blogs directly in your inbox.
</p>

<div className="flex mt-8">

<input
type="email"
placeholder="Enter your email"
className="flex-1 p-4 rounded-l-xl text-black"
/>

<button
className="bg-black px-8 rounded-r-xl"
>
Subscribe
</button>

</div>

</div>

</section>

)

}

export default Newsletter;