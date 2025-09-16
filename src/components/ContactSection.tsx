const ContactSection = () => {
  const getImageUrl = (name: string) => {
    return new URL(`/src/assets/${name}`, import.meta.url).href;
  };
  return (
    <div id="contactSection" className="container px-10 mx-auto relative mt-60">
      <div className="flex flex-col gap-10 md:flex-row-reverse justify-center">
        <div className="flex-1 rounded-xl overflow-hidden">
          <img src={getImageUrl("contact.webp")} alt="Contact Image" />
        </div>
        <div className="flex flex-col flex-1 gap-3 justify-center">
          <h2 className="text-2xl font-bold">Build Fun, Share Fun</h2>
          <p>
            Our mission is simple: make games that bring joy. Join us in
            creating worlds players love to explore.
          </p>
          <div>
            <a
              href="#gamesSection"
              className="inline-block p-[2px] rounded-3xl bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 font-bold hover:scale-105 transition-transform duration-300"
            >
              <span className="block px-6 py-2 rounded-3xl bg-neutral-900">
                <span className="bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Work With Us
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
