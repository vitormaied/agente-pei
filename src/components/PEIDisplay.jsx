import React from 'react';
import * as XLSX from 'xlsx';

const PEIDisplay = ({ peiData, studentData, onReset }) => {
    const handlePrint = () => {
        window.print();
    };

    const handleExportDoc = () => {
        const header = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>PEI - ${studentData.nome}</title>
        <style>
          body { font-family: Arial, sans-serif; font-size: 12pt; line-height: 1.5; }
          h1 { font-size: 18pt; font-weight: bold; text-align: center; margin-bottom: 20px; }
          h2 { font-size: 16pt; font-weight: bold; margin-top: 20px; margin-bottom: 10px; color: #333; }
          h3 { font-size: 14pt; font-weight: bold; margin-top: 15px; margin-bottom: 5px; color: #444; }
          p { margin-bottom: 10px; }
          ul { margin-bottom: 10px; }
          li { margin-bottom: 5px; }
          .header-info { margin-bottom: 30px; border: 1px solid #ccc; padding: 10px; }
          .header-info p { margin: 5px 0; }
          .label { font-weight: bold; }
        </style>
      </head>
      <body>
    `;

        const content = `
      <h1>Plano Educacional Individual</h1>
      <p style="text-align: center;">Ano Letivo: ${new Date().getFullYear()}</p>
      
      <div class="header-info">
        <p><span class="label">Escola:</span> ${studentData.escola}</p>
        <p><span class="label">Aluno(a):</span> ${studentData.nome}</p>
        <p><span class="label">Ano/Série:</span> ${studentData.ano}º Ano</p>
        <p><span class="label">Data:</span> ${new Date(studentData.data).toLocaleDateString('pt-BR')}</p>
        <p><span class="label">Deficiência:</span> ${studentData.deficiencia}</p>
        <p><span class="label">Componente Curricular:</span> ${studentData.componente}</p>
        <p><span class="label">Conteúdos:</span> ${studentData.conteudos}</p>
      </div>

      <h3>Objetivos</h3>
      <ul>${peiData.objetivos.map(item => `<li>${item}</li>`).join('')}</ul>

      <h3>Metas</h3>
      <ul>${peiData.metas.map(item => `<li>${item}</li>`).join('')}</ul>

      <h3>Habilidades a Desenvolver (BNCC)</h3>
      <ul>${peiData.habilidades.map(item => `<li>${item}</li>`).join('')}</ul>

      <h3>Metodologia</h3>
      <ul>${peiData.metodologia.map(item => `<li>${item}</li>`).join('')}</ul>

      <h3>Estratégias e Ações</h3>
      <ul>${peiData.estrategias.map(item => `<li>${item}</li>`).join('')}</ul>

      <h3>Avaliação</h3>
      <ul>${peiData.avaliacao.map(item => `<li>${item}</li>`).join('')}</ul>
      
      <p style="margin-top: 50px; text-align: center; font-size: 10pt; color: #888;">Gerado automaticamente pelo Agente PEI</p>
    `;

        const footer = `</body></html>`;
        const sourceHTML = header + content + footer;

        const source = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML);
        const fileDownload = document.createElement("a");
        document.body.appendChild(fileDownload);
        fileDownload.href = source;
        fileDownload.download = `PEI_${studentData.nome.replace(/\s+/g, '_')}.doc`;
        fileDownload.click();
        document.body.removeChild(fileDownload);
    };

    const handleExportXLSX = () => {
        const data = [
            ["Data:", new Date(studentData.data).toLocaleDateString('pt-BR')],
            ["Nome do Aluno (a)", studentData.nome],
            ["Deficiência:", studentData.deficiencia],
            ["Atividades Permanentes:", peiData.atividadesPermanentes || ""],
            ["Leitura pelo professor:", peiData.leituraProfessor || ""],
            ["Componente Curricular:", studentData.componente],
            ["Objetivos:", peiData.objetivos.join('\n')],
            ["Metas:", peiData.metas.join('\n')],
            ["Conteúdos:", studentData.conteudos],
            ["Habilidades:", peiData.habilidades.join('\n')],
            ["Texto bíblico:", peiData.textoBiblico || ""],
            ["Metodologia:", peiData.metodologia.join('\n')],
            ["Estratégias e ações:", peiData.estrategias.join('\n')],
            ["Avaliação:", peiData.avaliacao.join('\n')]
        ];

        const ws = XLSX.utils.aoa_to_sheet(data);

        // Styling (Basic width adjustment)
        const wscols = [
            { wch: 25 }, // Column A width
            { wch: 100 } // Column B width
        ];
        ws['!cols'] = wscols;

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "PEI");
        XLSX.writeFile(wb, `PEI_${studentData.nome.replace(/\s+/g, '_')}.xlsx`);
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 animate-fade-in">
            <div className="flex justify-between items-center mb-8 print:hidden">
                <h2 className="text-2xl font-bold text-slate-800">Plano Educacional Individual (PEI)</h2>
                <div className="space-x-3">
                    <button
                        onClick={onReset}
                        className="px-4 py-2 text-slate-600 hover:text-slate-800 font-medium transition-colors"
                    >
                        Novo PEI
                    </button>
                    <button
                        onClick={handleExportXLSX}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
                    >
                        Exportar Planilha
                    </button>
                    <button
                        onClick={handleExportDoc}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
                    >
                        Exportar DOC
                    </button>
                    <button
                        onClick={handlePrint}
                        className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
                    >
                        Imprimir / PDF
                    </button>
                </div>
            </div>

            {/* Printable Area */}
            <div className="print-content space-y-8">
                <header className="border-b-2 border-slate-200 pb-6 mb-6">
                    <h1 className="text-3xl font-bold text-center text-slate-900 mb-2">Plano Educacional Individual</h1>
                    <p className="text-center text-slate-500">Ano Letivo: {new Date().getFullYear()}</p>
                </header>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-xl border border-slate-100 print:bg-white print:border-slate-300">
                    <div className="md:col-span-2">
                        <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Escola</span>
                        <p className="text-lg font-medium text-slate-900">{studentData.escola}</p>
                    </div>
                    <div>
                        <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Aluno(a)</span>
                        <p className="text-lg font-medium text-slate-900">{studentData.nome}</p>
                    </div>
                    <div>
                        <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Ano/Série</span>
                        <p className="text-lg font-medium text-slate-900">{studentData.ano}º Ano</p>
                    </div>
                    <div>
                        <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Data</span>
                        <p className="text-lg font-medium text-slate-900">{new Date(studentData.data).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div>
                        <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Deficiência</span>
                        <p className="text-lg font-medium text-slate-900">{studentData.deficiencia}</p>
                    </div>
                    <div>
                        <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Componente Curricular</span>
                        <p className="text-lg font-medium text-slate-900">{studentData.componente}</p>
                    </div>
                    <div className="md:col-span-2">
                        <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Conteúdos</span>
                        <p className="text-lg font-medium text-slate-900">{studentData.conteudos}</p>
                    </div>
                </section>

                <div className="space-y-8">
                    <Section title="Objetivos" items={peiData.objetivos} color="indigo" />
                    <Section title="Metas" items={peiData.metas} color="blue" />
                    <Section title="Habilidades a Desenvolver (BNCC)" items={peiData.habilidades} color="emerald" />
                    <Section title="Metodologia" items={peiData.metodologia} color="amber" />
                    <Section title="Estratégias e Ações" items={peiData.estrategias} color="orange" />
                    <Section title="Avaliação" items={peiData.avaliacao} color="rose" />
                </div>

                <footer className="mt-12 pt-8 border-t border-slate-200 text-center text-sm text-slate-400 print:mt-20">
                    <p>Gerado automaticamente pelo Agente PEI</p>
                </footer>
            </div>
        </div>
    );
};

const Section = ({ title, items, color }) => {
    const colorClasses = {
        indigo: 'bg-indigo-50 border-indigo-100 text-indigo-900',
        blue: 'bg-blue-50 border-blue-100 text-blue-900',
        emerald: 'bg-emerald-50 border-emerald-100 text-emerald-900',
        amber: 'bg-amber-50 border-amber-100 text-amber-900',
        orange: 'bg-orange-50 border-orange-100 text-orange-900',
        rose: 'bg-rose-50 border-rose-100 text-rose-900',
    };

    return (
        <section>
            <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center">
                <span className={`w-2 h-8 rounded-full mr-3 ${colorClasses[color].split(' ')[0].replace('bg-', 'bg-').replace('-50', '-500')}`}></span>
                {title}
            </h3>
            <ul className={`list-disc list-inside space-y-2 p-5 rounded-xl border ${colorClasses[color]}`}>
                {items.map((item, index) => (
                    <li key={index} className="leading-relaxed">{item}</li>
                ))}
            </ul>
        </section>
    );
};

export default PEIDisplay;
