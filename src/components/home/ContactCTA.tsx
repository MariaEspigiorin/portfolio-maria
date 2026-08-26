"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "../animations/FadeIn";
import MagneticButton from "../animations/MagneticButton";
import Reveal from "../animations/Reveal";

const projectTypes = [
  "Identidade Visual",
  "Site",
  "E-commerce",
  "UI/UX",
  "Desenvolvimento",
  "Social Media / Design",
  "Outro",
];

type FormValues = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  company: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;
type SubmitStatus = "idle" | "loading" | "success" | "error";

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  message: "",
  company: "",
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateForm(values: FormValues) {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Informe seu nome.";
  }

  if (!isValidEmail(values.email.trim())) {
    errors.email = "Informe um e-mail válido.";
  }

  if (!values.projectType) {
    errors.projectType = "Escolha um tipo de projeto.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Conte um pouco mais sobre o projeto.";
  }

  return errors;
}

export default function ContactCTA() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));

    if (status === "error") {
      setStatus("idle");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          projectType: values.projectType,
          message: values.message,
          company: values.company,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        setStatus("error");
        return;
      }

      setValues(initialValues);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      data-theme="light"
      id="contato"
      className="relative overflow-hidden bg-[#F6F3ED] px-5 py-20 sm:px-6 md:px-8 md:py-30"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.045)_1px,transparent_1px)] bg-[size:90px_90px]" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="grid gap-12 border-y border-black/10 py-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20 lg:py-16">
          <div>
            <p className="font-body mb-8 text-[10px] font-bold uppercase tracking-[0.24em] text-[#264D3E] sm:text-xs sm:tracking-[0.32em]">
              Contato
            </p>

            <h2 className="font-clash max-w-3xl text-[46px] font-medium leading-[0.98] tracking-[-0.04em] text-[#171717] sm:text-6xl md:text-8xl md:tracking-[-0.05em]">
              <Reveal>Vamos criar</Reveal>
              <Reveal delay={0.08}>algo juntos?</Reveal>
            </h2>

            <FadeIn delay={0.18}>
              <p className="font-body mt-8 max-w-md text-base leading-relaxed text-black/55 md:mt-10 md:text-lg">
                Tem um projeto em mente? Conte um pouco sobre ele e vamos
                conversar.
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.12} className="lg:pt-1">
            {status === "success" ? (
              <div
                aria-live="polite"
                className="flex min-h-[360px] flex-col justify-center border-l-0 border-black/10 lg:border-l lg:pl-16"
              >
                <p className="font-body text-[11px] font-bold uppercase tracking-[0.24em] text-[#264D3E] sm:text-xs">
                  Mensagem enviada
                </p>
                <p className="font-clash mt-5 max-w-xl text-5xl font-medium leading-[1] tracking-[-0.03em] text-[#171717] sm:text-6xl">
                  Projeto recebido.
                </p>
                <p className="font-body mt-5 max-w-sm text-base leading-relaxed text-black/55">
                  Obrigada pelo contato. Retornarei assim que possível.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="group mt-9 inline-flex h-14 w-fit items-center gap-4 rounded-full border border-black/15 px-5 font-body text-xs font-bold uppercase tracking-[0.18em] text-[#264D3E] transition-colors hover:border-[#264D3E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#264D3E]"
                >
                  Enviar outra mensagem
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
                  />
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="border-l-0 border-black/10 lg:border-l lg:pl-16"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
                >
                  <label htmlFor="company">Empresa</label>
                  <input
                    id="company"
                    name="company"
                    tabIndex={-1}
                    autoComplete="organization"
                    value={values.company}
                    onChange={(event) =>
                      updateValue("company", event.target.value)
                    }
                  />
                </div>

                <div className="grid gap-7 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-8">
                  <div className="group">
                    <label
                      htmlFor="name"
                      className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-[#77736D] transition-colors group-focus-within:text-[#264D3E]"
                    >
                      Nome *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      placeholder="Seu nome"
                      value={values.name}
                      onChange={(event) => updateValue("name", event.target.value)}
                      className="mt-1 w-full border-0 border-b border-black/30 bg-transparent px-0 pb-3 pt-1 font-body text-[17px] text-[#171717] outline-none transition-colors placeholder:text-black/35 focus:border-[#264D3E] focus-visible:border-[#264D3E]"
                    />
                    {errors.name ? (
                      <p className="mt-2 font-body text-xs text-[#8B3A2E]">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="group">
                    <label
                      htmlFor="email"
                      className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-[#77736D] transition-colors group-focus-within:text-[#264D3E]"
                    >
                      E-mail *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      placeholder="seu@email.com"
                      value={values.email}
                      onChange={(event) =>
                        updateValue("email", event.target.value)
                      }
                      className="mt-1 w-full border-0 border-b border-black/30 bg-transparent px-0 pb-3 pt-1 font-body text-[17px] text-[#171717] outline-none transition-colors placeholder:text-black/35 focus:border-[#264D3E] focus-visible:border-[#264D3E]"
                    />
                    {errors.email ? (
                      <p className="mt-2 font-body text-xs text-[#8B3A2E]">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div className="group sm:col-span-2">
                    <label
                      htmlFor="phone"
                      className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-[#77736D] transition-colors group-focus-within:text-[#264D3E]"
                    >
                      WhatsApp
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      placeholder="(00) 00000-0000"
                      value={values.phone}
                      onChange={(event) =>
                        updateValue("phone", event.target.value)
                      }
                      className="mt-1 w-full border-0 border-b border-black/30 bg-transparent px-0 pb-3 pt-1 font-body text-[17px] text-[#171717] outline-none transition-colors placeholder:text-black/35 focus:border-[#264D3E] focus-visible:border-[#264D3E]"
                    />
                  </div>
                </div>

                <fieldset className="mt-8">
                  <legend className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-[#77736D]">
                    Tipo de projeto *
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {projectTypes.map((type) => {
                      const selected = values.projectType === type;

                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => updateValue("projectType", type)}
                          className={`rounded-full border px-4 py-2.5 font-body text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#264D3E] ${
                            selected
                              ? "border-[#264D3E] bg-[#264D3E] text-[#F6F3ED]"
                              : "border-black/20 bg-transparent text-[#171717] hover:border-[#264D3E]"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                  {errors.projectType ? (
                    <p className="mt-3 font-body text-xs text-[#8B3A2E]">
                      {errors.projectType}
                    </p>
                  ) : null}
                </fieldset>

                <div className="group mt-8">
                  <label
                    htmlFor="message"
                    className="font-body text-[11px] font-bold uppercase tracking-[0.22em] text-[#77736D] transition-colors group-focus-within:text-[#264D3E]"
                  >
                    Mensagem *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={3000}
                    placeholder="Conte um pouco sobre o projeto, sua ideia ou o que você precisa."
                    value={values.message}
                    onChange={(event) =>
                      updateValue("message", event.target.value)
                    }
                    className="mt-1 min-h-32 w-full resize-y border-0 border-b border-black/30 bg-transparent px-0 pb-3 pt-1 font-body text-[17px] leading-relaxed text-[#171717] outline-none transition-colors placeholder:text-black/35 focus:border-[#264D3E] focus-visible:border-[#264D3E] lg:min-h-36"
                  />
                  {errors.message ? (
                    <p className="mt-2 font-body text-xs text-[#8B3A2E]">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div
                  aria-live="polite"
                  className="mt-6 min-h-5 font-body text-sm text-[#8B3A2E]"
                >
                  {status === "error"
                    ? "Não foi possível enviar sua mensagem. Tente novamente em alguns instantes."
                    : null}
                </div>

                <div className="mt-6 flex justify-start sm:justify-end">
                  <MagneticButton className="inline-flex w-full min-[430px]:w-auto">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      data-cursor="Enviar"
                      className="group inline-flex h-16 w-full min-w-0 items-center justify-between gap-6 rounded-full bg-[#264D3E] px-7 font-body text-xs font-bold uppercase tracking-[0.18em] text-[#F6F3ED] transition-colors duration-300 hover:bg-[#1d3d31] disabled:pointer-events-none disabled:opacity-55 motion-reduce:transition-none min-[430px]:w-[250px]"
                    >
                      <span>
                        {status === "loading" ? "Enviando..." : "Enviar projeto"}
                      </span>
                      <ArrowUpRight
                        size={17}
                        className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
                      />
                    </button>
                  </MagneticButton>
                </div>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
