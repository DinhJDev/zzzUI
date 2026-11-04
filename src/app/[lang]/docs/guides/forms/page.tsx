import Link from "next/link";
import { enter, type LangProps, link, pick } from "@/lib/i18n/server";
import { JsonLd } from "@/lib/seo/json-ld";
import { guideGraph } from "@/seo/graph";
import { metadataFor } from "@/seo/site";
import { CodeBlock } from "../../_components/code-block";
import { Demo } from "../../_components/demo";
import { DocHeader, DocSection, Prose } from "../../_components/doc";
import FormJob from "../../_demos/form-job";
import FormsCourier from "../../_demos/forms-courier";

export const generateMetadata = metadataFor("/docs/guides/forms");

const install = "pnpm add react-hook-form zod @hookform/resolvers";

const schema = `const schema = z.object({
  courier: z.string().trim().min(2, "At least two letters."),
  district: z.enum(["harbor", "market", "rail", "canal"], {
    error: "Pick a district.",
  }),
  notes: z.string().max(140, "Keep it under 140 characters."),
  signed: z.boolean().refine((value) => value, "The parcel needs a signature."),
});

type Values = z.infer<typeof schema>;

const form = useForm<Values>({
  resolver: zodResolver(schema),
  // district is left out: a Select starts with nothing chosen
  defaultValues: { courier: "", notes: "", signed: false },
});`;

const wiring = `<Controller
  name="courier"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field name={field.name} invalid={fieldState.invalid}>
      <FieldLabel>Courier</FieldLabel>
      <Input {...field} />
      <FieldDescription>As it reads on the badge.</FieldDescription>
      <FieldError match={fieldState.invalid}>
        {fieldState.error?.message}
      </FieldError>
    </Field>
  )}
/>`;

const controls = `// Select: the value, its change, and the ref on the trigger, which takes focus
<Select
  items={districts}
  value={field.value ?? null}
  onValueChange={field.onChange}
>
  <SelectTrigger ref={field.ref} onBlur={field.onBlur}>
    <SelectValue placeholder="Pick a district" />
  </SelectTrigger>
  …
</Select>

// Checkbox: checked instead of value, inside the label so its words are clickable
<FieldLabel className="flex items-center gap-2.5">
  <Checkbox
    ref={field.ref}
    checked={field.value}
    onCheckedChange={field.onChange}
    onBlur={field.onBlur}
  />
  Signed for on hand-off
</FieldLabel>`;

const server = `const onSubmit = form.handleSubmit(async (values) => {
  const { errors } = await book(values);
  if (errors) {
    form.setError(
      "district",
      { type: "server", message: errors.district },
      { shouldFocus: true },
    );
    return;
  }
  form.reset();
});

<Form onSubmit={onSubmit}>…</Form>`;

export default async function FormsGuide({ params }: LangProps) {
  await enter(params);
  return (
    <>
      <JsonLd data={guideGraph("/docs/guides/forms", "2026-11-04")} />
      <DocHeader
        title={pick({
          en: "Forms with zzzUI, react-hook-form and zod",
          zh: "用 zzzUI、react-hook-form 与 zod 构建表单",
        })}
        lead={pick({
          en: "One form from start to finish: a zod schema, react-hook-form with zodResolver, and a zzzUI Field around every control, so each label, description and error belongs to its control. Then errors from the server, focus on the first error, and when you need none of it.",
          zh: "从头到尾搭建一个表单：一份 zod schema、通过 zodResolver 接入的 react-hook-form，每个控件外层包裹一个 zzzUI 的 Field，让标签、说明和错误信息都关联到对应的控件。随后介绍服务端返回的错误、聚焦到第一个错误，以及什么情况下无需这些。",
        })}
      />

      <DocSection
        id="example"
        title={pick({ en: "The whole form", zh: "完整的表单" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                A courier books a night run. Submit it empty to see zod's
                messages; pick Canal side to get one from the server.
              </p>
            ),
            zh: (
              <p>
                快递员预约一趟夜间配送。直接提交空表单可以看到 zod
                的错误信息；选择 Canal side 则会收到服务端返回的错误。
              </p>
            ),
          })}
        </Prose>
        <Demo
          file="forms-courier"
          title={pick({ en: "Book a night run", zh: "预约夜间配送" })}
        >
          <FormsCourier />
        </Demo>
        <CodeBlock code={install} lang="bash" />
      </DocSection>

      <DocSection id="schema" title={pick({ en: "The schema", zh: "Schema" })}>
        <Prose>
          {pick({
            en: (
              <p>
                The rules and their messages live in one zod object, and the
                form's type is inferred from it, so the two cannot disagree.
                Write the messages in your users' language here: they are what
                FieldError shows. react-hook-form validates on submit, then on
                every change (its <code>mode</code> and{" "}
                <code>reValidateMode</code> defaults).
              </p>
            ),
            zh: (
              <p>
                校验规则与错误信息都写在同一个 zod
                对象里，表单的类型也由它推导，二者不会出现分歧。请在这里用目标用户的语言书写错误信息，FieldError
                显示的就是这些文字。react-hook-form
                在提交时校验，之后每次修改都会重新校验（即 <code>mode</code> 与{" "}
                <code>reValidateMode</code> 的默认值）。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={schema} />
      </DocSection>

      <DocSection
        id="wiring"
        title={pick({ en: "Wiring a control", zh: "接入控件" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Each control goes through a Controller. Its{" "}
                  <code>render</code> gets the <code>field</code> (value,
                  onChange, onBlur, name, ref) and the <code>fieldState</code>:
                  the field goes to the control, the field state to the{" "}
                  <Link href={link("/docs/field")}>Field</Link> around it.
                </p>
                <ul>
                  <li>
                    <code>invalid</code> on Field marks the control{" "}
                    <code>aria-invalid</code> and turns its outline and the
                    label to danger.
                  </li>
                  <li>
                    <code>match</code> on FieldError, with the message as
                    children, shows it: by itself FieldError shows only when
                    Base UI's own validation fails, and here the validation
                    happens in react-hook-form.
                  </li>
                  <li>
                    FieldLabel names the control; FieldDescription and the shown
                    FieldError are tied to it with <code>aria-describedby</code>
                    , so they are read when it has focus.
                  </li>
                  <li>
                    <code>name</code> on Field is the key Base UI's Form uses
                    for its values and its <code>errors</code>.
                  </li>
                </ul>
              </>
            ),
            zh: (
              <>
                <p>
                  每个控件都通过 Controller 接入。它的 <code>render</code> 接收{" "}
                  <code>field</code>（value、onChange、onBlur、name、ref）和{" "}
                  <code>fieldState</code>：field 交给控件，fieldState 交给外层的{" "}
                  <Link href={link("/docs/field")}>Field</Link>。
                </p>
                <ul>
                  <li>
                    Field 的 <code>invalid</code> 会让控件带上{" "}
                    <code>aria-invalid</code>，描边与标签一同变为危险色。
                  </li>
                  <li>
                    为 FieldError 设置 <code>match</code>
                    ，并把错误信息作为 children 传入，它才会显示：FieldError
                    默认只在 Base UI 自身的校验失败时出现，而这里的校验由
                    react-hook-form 完成。
                  </li>
                  <li>
                    FieldLabel 为控件提供名称；FieldDescription 和当前显示的
                    FieldError 通过 <code>aria-describedby</code>{" "}
                    关联到控件，控件获得焦点时，它们会被读出。
                  </li>
                  <li>
                    Base UI 的 Form 以 Field 的 <code>name</code>{" "}
                    为键，存放各字段的值并匹配 <code>errors</code>。
                  </li>
                </ul>
              </>
            ),
          })}
        </Prose>
        <CodeBlock code={wiring} />
        <Prose>
          {pick({
            en: (
              <ul>
                <li>
                  <Link href={link("/docs/input")}>Input</Link> and{" "}
                  <Link href={link("/docs/textarea")}>Textarea</Link> take the
                  whole field (<code>{"{...field}"}</code>): they render a real{" "}
                  <code>&lt;input&gt;</code> and <code>&lt;textarea&gt;</code>,
                  and the ref reaches it. For the same reason they would take
                  react-hook-form's <code>register</code>; this guide uses a
                  Controller for every control so each reads its error the same
                  way.
                </li>
                <li>
                  <Link href={link("/docs/select")}>Select</Link> takes{" "}
                  <code>value</code> and <code>onValueChange</code>; the ref and{" "}
                  <code>onBlur</code> go on SelectTrigger, the element that
                  takes focus. <code>null</code> shows the placeholder, where{" "}
                  <code>undefined</code> would leave the Select uncontrolled.
                </li>
                <li>
                  <Link href={link("/docs/checkbox")}>Checkbox</Link> takes{" "}
                  <code>checked</code> and <code>onCheckedChange</code>, and the
                  ref. It is a <code>&lt;span&gt;</code> with role checkbox and
                  a hidden input; inside the FieldLabel, its words are
                  clickable.
                </li>
              </ul>
            ),
            zh: (
              <ul>
                <li>
                  <Link href={link("/docs/input")}>Input</Link> 与{" "}
                  <Link href={link("/docs/textarea")}>Textarea</Link>{" "}
                  直接接收整个 field（<code>{"{...field}"}</code>
                  ）：它们渲染真实的 <code>&lt;input&gt;</code> 与{" "}
                  <code>&lt;textarea&gt;</code>，ref
                  会传到该元素上。出于同样的原因，它们也能接收 react-hook-form
                  的 <code>register</code>；本指南为所有控件统一使用
                  Controller，让每个控件以同样的方式读取错误。
                </li>
                <li>
                  <Link href={link("/docs/select")}>Select</Link> 接收{" "}
                  <code>value</code> 与 <code>onValueChange</code>；ref 和{" "}
                  <code>onBlur</code> 放在 SelectTrigger
                  上，因为获得焦点的是它。值为 <code>null</code>{" "}
                  时显示占位文字，若传入 <code>undefined</code>，Select
                  会变成非受控组件。
                </li>
                <li>
                  <Link href={link("/docs/checkbox")}>Checkbox</Link> 接收{" "}
                  <code>checked</code>、<code>onCheckedChange</code> 和
                  ref。它是一个 role 为 checkbox 的 <code>&lt;span&gt;</code>
                  ，并附带一个隐藏的 input；放在 FieldLabel
                  内时，标签里的文字也可以点击。
                </li>
              </ul>
            ),
          })}
        </Prose>
        <CodeBlock code={controls} />
      </DocSection>

      <DocSection
        id="server"
        title={pick({ en: "Errors from the server", zh: "服务端返回的错误" })}
      >
        <Prose>
          {pick({
            en: (
              <p>
                Some errors only the server knows: here, that the canal locks
                are shut tonight. Put them into react-hook-form with{" "}
                <code>setError</code>, and they reach the Field through the same{" "}
                <code>fieldState</code> as zod's; <code>shouldFocus</code> moves
                focus to the field. The error goes once the value changes and
                the schema passes again.
              </p>
            ),
            zh: (
              <p>
                有些错误只有服务端知道，比如这里的「运河船闸今晚关闭」。用{" "}
                <code>setError</code> 把它交给 react-hook-form，它就会和 zod
                的错误一样，经由 <code>fieldState</code> 传到 Field；
                <code>shouldFocus</code> 会把焦点移到该字段。值被修改且重新通过
                schema 校验后，错误随即消失。
              </p>
            ),
          })}
        </Prose>
        <CodeBlock code={server} />
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  Without react-hook-form, Base UI's{" "}
                  <Link href={link("/docs/form")}>Form</Link> has its own way:{" "}
                  <code>errors</code>, an object keyed by each Field's{" "}
                  <code>name</code>. It marks those Fields invalid, shows each
                  message in the Field's FieldError, and drops a Field's message
                  as soon as its value changes. When <code>errors</code> changes
                  after a submit, Form moves focus to the first invalid field.
                </p>
                <p>
                  Keep to one of the two in a form. With a Controller, the
                  FieldError's children are react-hook-form's message, and
                  children take the place of the message Form would put there.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  不使用 react-hook-form 时，Base UI 的{" "}
                  <Link href={link("/docs/form")}>Form</Link> 自有一套做法：传入{" "}
                  <code>errors</code>，一个以各 Field 的 <code>name</code>{" "}
                  为键的对象。Form 会把这些 Field 标记为无效，在对应的
                  FieldError
                  中显示错误信息，字段的值一旦修改，该字段的错误就会清除。提交之后{" "}
                  <code>errors</code> 发生变化时，Form
                  会把焦点移到第一个无效字段。
                </p>
                <p>
                  同一个表单里只用其中一种。使用 Controller 时，FieldError 的
                  children 是 react-hook-form 的错误信息，children 会取代 Form
                  原本要填入的信息。
                </p>
              </>
            ),
          })}
        </Prose>
        <Demo
          file="form-job"
          title={pick({
            en: "Errors from the server, without react-hook-form",
            zh: "不借助 react-hook-form 显示服务端错误",
          })}
        >
          <FormJob />
        </Demo>
      </DocSection>

      <DocSection
        id="focus"
        title={pick({ en: "Focus on the first error", zh: "聚焦到第一个错误" })}
      >
        <Prose>
          {pick({
            en: (
              <>
                <p>
                  FieldError is not a live region: a screen reader reads it when
                  focus reaches the field. So a failed submit moves focus to the
                  first field with an error. react-hook-form does it (
                  <code>shouldFocusError</code>, on by default) through the ref
                  each Controller hands out, which is why the ref goes to the
                  element that takes focus: the input, the Select's trigger, the
                  checkbox.
                </p>
                <p>
                  Base UI's Form does its part too. On submit it runs every
                  Field's own validation; if a Field is invalid (a{" "}
                  <code>validate</code> that fails, a native constraint such as{" "}
                  <code>required</code>, or <code>invalid</code> set from
                  outside), it stops the submit and focuses the first such
                  control in the page's order, selecting the text in an input.
                  With react-hook-form this happens when the form is submitted
                  again while an error still shows: the Field is still{" "}
                  <code>invalid</code>, so Form focuses it and the
                  react-hook-form handler does not run.
                </p>
              </>
            ),
            zh: (
              <>
                <p>
                  FieldError
                  不是实时区域：焦点到达该字段时，读屏软件才会读出它。因此提交失败时，焦点要移到第一个出错的字段。react-hook-form
                  会通过每个 Controller 提供的 ref 完成这一步（
                  <code>shouldFocusError</code>
                  ，默认开启），所以 ref
                  要交给真正获得焦点的元素：输入框、Select 的触发器、复选框。
                </p>
                <p>
                  Base UI 的 Form 也会参与。提交时它会执行每个 Field
                  自身的校验；只要有 Field 无效（<code>validate</code>{" "}
                  返回错误、<code>required</code>{" "}
                  等原生约束未满足，或从外部设置了 <code>invalid</code>
                  ），就会阻止提交，并按页面顺序聚焦第一个无效的控件，输入框中的文字会被选中。搭配
                  react-hook-form 时，这种情况出现在错误仍在显示时再次提交：该
                  Field 仍是 <code>invalid</code>，Form
                  会聚焦它，react-hook-form 的提交处理函数不会执行。
                </p>
              </>
            ),
          })}
        </Prose>
      </DocSection>

      <DocSection
        id="native"
        title={pick({
          en: "Native or controlled",
          zh: "原生表单还是受控表单",
        })}
      >
        <Prose>
          {pick({
            en: (
              <ul>
                <li>
                  <strong>Native:</strong> Base UI's Form on its own, as in the
                  job form above. The controls keep their own values; each Field
                  validates with <code>required</code> and the other native
                  constraints, or a <code>validate</code> function, when its{" "}
                  <code>validationMode</code> says (on submit by default, then
                  on every change); <code>onFormSubmit</code> gets every named
                  Field's value once they are all valid; <code>errors</code>{" "}
                  carries the server's. Enough for a short form with simple
                  rules, and no library to add.
                </li>
                <li>
                  <strong>Controlled:</strong> react-hook-form with zod, as in
                  the courier form. Every value lives in react-hook-form; the
                  schema can be shared with the server, check fields against
                  each other, transform values and type the result. Base UI
                  still does the labelling, the invalid state and the focus.
                </li>
              </ul>
            ),
            zh: (
              <ul>
                <li>
                  <strong>原生表单：</strong>单独使用 Base UI 的
                  Form，如上面发布委托的表单。控件各自保存值；每个 Field 依据{" "}
                  <code>required</code> 等原生约束或 <code>validate</code>{" "}
                  函数校验，校验时机由 <code>validationMode</code>{" "}
                  决定（默认在提交时，之后每次修改时）；所有字段都通过校验后，
                  <code>onFormSubmit</code> 收到每个具名 Field 的值；
                  <code>errors</code>{" "}
                  用于传入服务端返回的错误。字段少、规则简单的表单用它就够了，无需额外引入库。
                </li>
                <li>
                  <strong>受控表单：</strong>react-hook-form 搭配
                  zod，如上面的配送表单。所有值都由 react-hook-form 管理；schema
                  可以与服务端共用，可以校验字段之间的关系、转换值，并为结果提供类型。标签关联、无效状态与焦点仍由
                  Base UI 负责。
                </li>
              </ul>
            ),
          })}
        </Prose>
      </DocSection>
    </>
  );
}
