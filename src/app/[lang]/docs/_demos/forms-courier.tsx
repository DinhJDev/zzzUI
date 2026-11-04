"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/zero/button";
import { Checkbox } from "@/components/zero/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/zero/field";
import {
  Fieldset,
  FieldsetLegend,
  Form,
  FormActions,
} from "@/components/zero/form";
import { Input } from "@/components/zero/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/zero/select";
import { Textarea } from "@/components/zero/textarea";

const districts = {
  harbor: "Harbor",
  market: "Old market",
  rail: "Rail yards",
  canal: "Canal side",
};

const schema = z.object({
  courier: z.string().trim().min(2, "At least two letters."),
  district: z.enum(["harbor", "market", "rail", "canal"], {
    error: "Pick a district.",
  }),
  notes: z.string().max(140, "Keep it under 140 characters."),
  signed: z.boolean().refine((value) => value, "The parcel needs a signature."),
});

type Values = z.infer<typeof schema>;

/** Stands in for the server: the canal locks are shut tonight. */
async function book(values: Values) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  if (values.district === "canal") {
    return { errors: { district: "The canal locks are shut tonight." } };
  }
  return { errors: null };
}

export default function FormsCourier() {
  const [booked, setBooked] = useState("");
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { courier: "", notes: "", signed: false },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    const { errors } = await book(values);
    if (errors) {
      form.setError(
        "district",
        { type: "server", message: errors.district },
        { shouldFocus: true },
      );
      return;
    }
    setBooked(`${values.courier}, ${districts[values.district]}`);
    form.reset();
  });

  return (
    <Form className="w-full max-w-md" onSubmit={onSubmit}>
      <Fieldset>
        <FieldsetLegend>Book a night run</FieldsetLegend>
        <Controller
          name="courier"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field name={field.name} invalid={fieldState.invalid}>
              <FieldLabel>Courier</FieldLabel>
              <Input {...field} autoComplete="off" />
              <FieldDescription>As it reads on the badge.</FieldDescription>
              <FieldError match={fieldState.invalid}>
                {fieldState.error?.message}
              </FieldError>
            </Field>
          )}
        />
        <Controller
          name="district"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field name={field.name} invalid={fieldState.invalid}>
              <FieldLabel>Drop district</FieldLabel>
              <Select
                items={districts}
                value={field.value ?? null}
                onValueChange={field.onChange}
              >
                <SelectTrigger ref={field.ref} onBlur={field.onBlur}>
                  <SelectValue placeholder="Pick a district" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(districts).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError match={fieldState.invalid}>
                {fieldState.error?.message}
              </FieldError>
            </Field>
          )}
        />
        <Controller
          name="notes"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field name={field.name} invalid={fieldState.invalid}>
              <FieldLabel>Notes for the courier</FieldLabel>
              <Textarea {...field} placeholder="Gate code, who to ask for" />
              <FieldError match={fieldState.invalid}>
                {fieldState.error?.message}
              </FieldError>
            </Field>
          )}
        />
        <Controller
          name="signed"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field name={field.name} invalid={fieldState.invalid}>
              <FieldLabel className="flex items-center gap-2.5">
                <Checkbox
                  ref={field.ref}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  onBlur={field.onBlur}
                />
                Signed for on hand-off
              </FieldLabel>
              <FieldError match={fieldState.invalid}>
                {fieldState.error?.message}
              </FieldError>
            </Field>
          )}
        />
      </Fieldset>
      <FormActions>
        <Button type="submit" disabled={form.formState.isSubmitting}>
          Book the run
        </Button>
        {booked ? (
          <span className="font-medium font-zero-text text-zero-sm text-zero-accent">
            Booked: {booked}
          </span>
        ) : null}
      </FormActions>
    </Form>
  );
}
