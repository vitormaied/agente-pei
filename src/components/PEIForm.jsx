import React, { useState } from 'react';

const PEIForm = ({ onGenerate }) => {
    const [formData, setFormData] = useState({
        data: new Date().toISOString().split('T')[0],
        escola: '',
        nome: '',
        ano: '',
        deficiencia: '',
        componente: '',
        conteudos: '',
        atividadesPermanentes: '',
        leituraProfessor: '',
        textoBiblico: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onGenerate(formData);
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">Dados do PEI</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Data</label>
                        <input
                            type="date"
                            name="data"
                            value={formData.data}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Ano/Série</label>
                        <select
                            name="ano"
                            value={formData.ano}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            required
                        >
                            <option value="">Selecione...</option>
                            <option value="1">1º Ano</option>
                            <option value="2">2º Ano</option>
                            <option value="3">3º Ano</option>
                            <option value="4">4º Ano</option>
                            <option value="5">5º Ano</option>
                            <option value="6">6º Ano</option>
                            <option value="7">7º Ano</option>
                            <option value="8">8º Ano</option>
                            <option value="9">9º Ano</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Nome da Escola</label>
                        <input
                            type="text"
                            name="escola"
                            value={formData.escola}
                            onChange={handleChange}
                            placeholder="Ex: Escola Municipal..."
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Aluno(a)</label>
                        <input
                            type="text"
                            name="nome"
                            value={formData.nome}
                            onChange={handleChange}
                            placeholder="Ex: João Silva"
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Deficiência / Necessidade Especial</label>
                        <input
                            type="text"
                            name="deficiencia"
                            value={formData.deficiencia}
                            onChange={handleChange}
                            placeholder="Ex: Autismo, Deficiência Intelectual..."
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Componente Curricular</label>
                        <input
                            type="text"
                            name="componente"
                            value={formData.componente}
                            onChange={handleChange}
                            placeholder="Ex: Matemática, Língua Portuguesa..."
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Conteúdos</label>
                    <textarea
                        name="conteudos"
                        value={formData.conteudos}
                        onChange={handleChange}
                        placeholder="Ex: Adição com reserva, Leitura e interpretação de texto..."
                        rows="3"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Atividades Permanentes</label>
                    <textarea
                        name="atividadesPermanentes"
                        value={formData.atividadesPermanentes}
                        onChange={handleChange}
                        placeholder="Ex: Acolhida, Chamada, Calendário..."
                        rows="2"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors resize-none"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Leitura pelo Professor</label>
                        <input
                            type="text"
                            name="leituraProfessor"
                            value={formData.leituraProfessor}
                            onChange={handleChange}
                            placeholder="Ex: O Pequeno Príncipe"
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Texto Bíblico / Inspiracional</label>
                        <input
                            type="text"
                            name="textoBiblico"
                            value={formData.textoBiblico}
                            onChange={handleChange}
                            placeholder="Ex: Salmos 23:1"
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
                >
                    Gerar PEI
                </button>
            </form>
        </div>
    );
};

export default PEIForm;
