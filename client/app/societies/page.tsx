import Socities from "../components/socities"

const page = () => {
  return (
    <>
      <section className="sticky top-0 -z-10 bg-[url('/sports_cover.png')] bg-cover bg-center w-full h-[90vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60 flex flex-col items-center justify-center">
          <h1 className="text-white text-5xl md:text-7xl font-bold tracking-tight uppercase drop-shadow-2xl text-center px-4">
            Socities
          </h1>

          <div className="w-20 h-1 bg-yellow-500 mt-4 shadow-lg"></div>
        </div>
      </section>

      <section className="relative z-10 bg-white">
        <div className="min-h-screen">
            <Socities/>
        </div>
      </section>
    </>
  )
}

export default page