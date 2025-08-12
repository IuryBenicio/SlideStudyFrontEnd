import "./SectionCss.css";

export default function HomeDashboard() {
  return (
    <section className="flex-col">
      <div className="title">
        <h2>SLIDE STUDY</h2>
        <p>Seu auxiliador de estudo</p>
      </div>
      <div className="resume">
        <p></p>
      </div>
      <div className="input">
        <div className="max-w-sm input-file">
          <form>
            <span>Importe aqui os seus slides</span>
            <p className="obs">*apenas arquivos .pdf ou .pptx</p>
            <label className="block">
              <input
                type="file"
                className="block w-full text-sm text-gray-500
                file:me-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:text-sm file:font-semibold
                file:bg-sky-500 file:text-white
                hover:file:bg-blue-700
                file:disabled:opacity-50 file:disabled:pointer-events-none
                "
                accept=".pdf, .ppt, .pptx, application/pdf, application/vnd.ms-powerpoint, application/vnd.openxmlformats-officedocument.presentationml.presentation"
              />
            </label>
          </form>
        </div>
      </div>
    </section>
  );
}
