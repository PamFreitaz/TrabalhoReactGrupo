import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const Schema = yup.object({
    name: yup.string().required("Nome obrigatório"),
    price: yup.number().typeError("Preço inválido").positive("Deve ser positivo").required("Preço obrigatório"),
    description: yup.string().required("Descrição obrigatória"),
    categoryId: yup.string().required("Categoria obrigatória"),
    imageUrl: yup.string().url("URL inválida").nullable(),
});

export default function ProductForm({ defaultValues = {}, onSubmit, categories = [] }) {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: yupResolver(Schema),
        defaultValues,
    });

    return (
        <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
            <h3>{defaultValues.id ? "Editar produto" : "Novo produto"}</h3>

            <label>Nome</label>
            <input className="input" {...register("name")} />
            <p style={{ color: "red" }}>{errors.name?.message}</p>

            <label>Preço</label>
            <input className="input" type="number" step="0.01" {...register("price")} />
            <p style={{ color: "red" }}>{errors.price?.message}</p>

            <label>Categoria</label>
            <select className="input" {...register("categoryId")}>
                <option value="">Selecione</option>
                {categories.map((c) => (
                    <option value={c.id} key={c.id}>{c.name || c.nome}</option>
                ))}
            </select>
            <p style={{ color: "red" }}>{errors.categoryId?.message}</p>

            <label>Imagem (URL)</label>
            <input className="input" {...register("imageUrl")} />
            <p style={{ color: "red" }}>{errors.imageUrl?.message}</p>

            <label>Descrição</label>
            <textarea className="input" rows={4} {...register("description")}></textarea>
            <p style={{ color: "red" }}>{errors.description?.message}</p>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                <button type="button" className="btn secondary" onClick={() => window.history.back()}>Cancelar</button>
                <button type="submit" className="btn" disabled={isSubmitting}>
                    {isSubmitting ? "Salvando..." : "Salvar"}
                </button>
            </div>
        </form>
    );
}