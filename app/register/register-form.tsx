"use client";

import { useState, type ReactNode } from "react";

const inputClass =
  "h-10 rounded-md border border-zinc-200 px-3 dark:border-zinc-800 dark:bg-black";
const labelClass = "grid gap-1 text-sm text-zinc-700 dark:text-zinc-300";

/**
 * Formulaire d'inscription. Client uniquement pour afficher la classe quand le
 * statut est « étudiant » ; l'envoi passe par la server action reçue en prop.
 * Le texte des CGU (rendu côté serveur) arrive en `children`.
 */
export function RegisterForm({
  action,
  termsVersion,
  children,
}: {
  action: (formData: FormData) => Promise<void>;
  termsVersion: string;
  children: ReactNode;
}) {
  const [status, setStatus] = useState("STUDENT");
  const isStudent = status === "STUDENT";

  return (
    <form action={action} className="mt-4 grid grid-cols-1 gap-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={labelClass}>
          Prénom
          <input name="firstName" required maxLength={100} className={inputClass} />
        </label>
        <label className={labelClass}>
          Nom
          <input name="lastName" required maxLength={100} className={inputClass} />
        </label>
      </div>

      <label className={labelClass}>
        Email
        <input name="email" type="email" required className={inputClass} />
      </label>

      <label className={labelClass}>
        Mot de passe
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          required
          maxLength={128}
          className={inputClass}
        />
      </label>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={labelClass}>
          Statut
          <select
            name="statusInSchool"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={inputClass}
          >
            <option value="STUDENT">Étudiant</option>
            <option value="ALUMNI">Ancien élève</option>
            <option value="TEACHER">Enseignant</option>
          </select>
        </label>

        {isStudent ? (
          <label className={labelClass}>
            Classe
            <select name="studentClass" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Choisir…
              </option>
              {["I1", "I2", "I3", "M1", "M2"].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className={labelClass}>
          Téléphone (optionnel)
          <input name="phoneNumber" maxLength={30} className={inputClass} />
        </label>
        <label className={labelClass}>
          Cursus en cours (optionnel)
          <input name="currentCourse" maxLength={255} className={inputClass} />
        </label>
      </div>

      <fieldset className="mt-2 grid gap-2">
        <legend className="text-sm font-medium text-black dark:text-zinc-50">
          Conditions d&apos;utilisation{" "}
          <span className="font-normal text-zinc-500">(version {termsVersion})</span>
        </legend>
        <div className="max-h-64 overflow-y-auto rounded-md border border-zinc-200 p-4 dark:border-zinc-800">
          {children}
        </div>
        <label className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
          <input name="acceptTerms" type="checkbox" required className="mt-1" />
          <span>J&apos;ai lu et j&apos;accepte les conditions d&apos;utilisation.</span>
        </label>
        <input type="hidden" name="acceptedTermsVersion" value={termsVersion} />
      </fieldset>

      <button
        type="submit"
        className="mt-2 h-11 rounded-md bg-black px-4 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        Créer mon compte
      </button>
    </form>
  );
}
