import { useState } from "react";
import type { Question } from "@shared/questions";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Checkbox } from "../ui/checkbox";
import { Slider } from "../ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import SmartDefault from "./SmartDefault";
import { HelpCircle, Plus, Trash2 } from "lucide-react";

interface QuestionCardProps {
  question: Question;
  value: any;
  onChange: (value: any) => void;
  number: number;
}

export default function QuestionCard({
  question,
  value,
  onChange,
  number,
}: QuestionCardProps) {
  const hasSmartDefault =
    question.smartDefault !== undefined && question.smartDefault !== null;
  const isUsingDefault =
    value === undefined || value === null || value === "";
  const displayValue = isUsingDefault ? question.smartDefault : value;
  const [accepted, setAccepted] = useState(!isUsingDefault);

  function handleAcceptDefault() {
    onChange(question.smartDefault);
    setAccepted(true);
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6 transition-all hover:border-primary/20">
      <div className="flex items-start gap-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">
          {number}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium">{question.label}</h3>
            {question.required && (
              <span className="text-destructive text-xs">*</span>
            )}
            {question.helpText && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <HelpCircle className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-xs">
                    <p>{question.helpText}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            {question.description}
          </p>

          <QuestionInput
            question={question}
            value={displayValue}
            onChange={(v) => {
              onChange(v);
              setAccepted(true);
            }}
          />

          {hasSmartDefault && question.smartDefaultReason && (
            <SmartDefault
              reason={question.smartDefaultReason}
              onAccept={handleAcceptDefault}
              accepted={accepted}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function QuestionInput({
  question,
  value,
  onChange,
}: {
  question: Question;
  value: any;
  onChange: (value: any) => void;
}) {
  switch (question.type) {
    case "text":
      return (
        <Textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your answer..."
          className="min-h-[80px] resize-y"
        />
      );

    case "select":
      return (
        <Select value={value || ""} onValueChange={onChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select an option..." />
          </SelectTrigger>
          <SelectContent>
            {question.options?.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );

    case "multi_select":
      return <MultiSelectInput question={question} value={value} onChange={onChange} />;

    case "number":
      return (
        <Input
          type="number"
          value={value ?? ""}
          min={question.min}
          max={question.max}
          step={question.step}
          onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
          className="w-48"
        />
      );

    case "slider":
      return <SliderInput question={question} value={value} onChange={onChange} />;

    case "boolean":
      return (
        <div className="flex items-center gap-3">
          <Switch
            checked={value ?? false}
            onCheckedChange={onChange}
          />
          <Label className="text-sm text-muted-foreground">
            {value ? "Yes" : "No"}
          </Label>
        </div>
      );

    case "matrix":
      return <MatrixInput question={question} value={value} onChange={onChange} />;

    case "dynamic_list":
      return <DynamicListInput question={question} value={value} onChange={onChange} />;

    default:
      return (
        <Input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your answer..."
        />
      );
  }
}

function MultiSelectInput({
  question,
  value,
  onChange,
}: {
  question: Question;
  value: any;
  onChange: (value: any) => void;
}) {
  const selected: string[] = Array.isArray(value) ? value : [];

  function toggle(optValue: string) {
    if (selected.includes(optValue)) {
      onChange(selected.filter((v) => v !== optValue));
    } else {
      onChange([...selected, optValue]);
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {question.options?.map((opt) => (
        <label
          key={opt.value}
          className="flex items-center gap-2.5 p-2.5 rounded-lg border border-border hover:border-primary/30 cursor-pointer transition-colors has-[:checked]:border-primary/50 has-[:checked]:bg-primary/5"
        >
          <Checkbox
            checked={selected.includes(opt.value)}
            onCheckedChange={() => toggle(opt.value)}
          />
          <span className="text-sm">{opt.label}</span>
        </label>
      ))}
    </div>
  );
}

function SliderInput({
  question,
  value,
  onChange,
}: {
  question: Question;
  value: any;
  onChange: (value: any) => void;
}) {
  const min = question.min ?? 0;
  const max = question.max ?? 100;
  const step = question.step ?? 1;
  const current = value ?? min;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{min}</span>
        <span className="text-lg font-bold text-primary">{current}</span>
        <span className="text-sm text-muted-foreground">{max}</span>
      </div>
      <Slider
        value={[current]}
        min={min}
        max={max}
        step={step}
        onValueChange={([v]) => onChange(v)}
      />
    </div>
  );
}

function MatrixInput({
  question,
  value,
  onChange,
}: {
  question: Question;
  value: any;
  onChange: (value: any) => void;
}) {
  const rows = question.matrixRows || [];
  const cols = question.matrixColumns || [];
  const matrix: Record<string, any> = value || {};

  function setCellValue(row: string, col: string, cellValue: any) {
    const rowData = typeof matrix[row] === "object" ? matrix[row] : {};
    onChange({
      ...matrix,
      [row]: { ...rowData, [col]: cellValue },
    });
  }

  function setSimpleValue(row: string, cellValue: any) {
    onChange({ ...matrix, [row]: cellValue });
  }

  // Simple single-column matrix (like adoption targets or resource allocation)
  if (cols.length === 1) {
    return (
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row} className="flex items-center gap-3">
            <span className="text-sm w-48 flex-shrink-0 truncate">{row}</span>
            <Input
              type="number"
              value={matrix[row] ?? ""}
              min={question.min}
              max={question.max}
              onChange={(e) =>
                setSimpleValue(row, e.target.value ? Number(e.target.value) : null)
              }
              className="w-24"
            />
            {cols[0] && (
              <span className="text-xs text-muted-foreground">{cols[0]}</span>
            )}
          </div>
        ))}
      </div>
    );
  }

  // Rating-style matrix (like conviction emphasis 1-10)
  const isRatingMatrix = cols.every((c) => !isNaN(Number(c)));
  if (isRatingMatrix) {
    return (
      <div className="space-y-3">
        {rows.map((row) => {
          const currentVal = typeof matrix[row] === "number" ? matrix[row] : null;
          return (
            <div key={row} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm">{row}</span>
                <span className="text-sm font-medium text-primary">{currentVal ?? "—"}</span>
              </div>
              <Slider
                value={[currentVal ?? Number(cols[0])]}
                min={Number(cols[0])}
                max={Number(cols[cols.length - 1])}
                step={1}
                onValueChange={([v]) => setSimpleValue(row, v)}
              />
            </div>
          );
        })}
      </div>
    );
  }

  // Full matrix with multiple columns (like capability importance)
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 pr-4 font-medium text-muted-foreground">
              &nbsp;
            </th>
            {cols.map((col) => (
              <th key={col} className="text-center py-2 px-2 font-medium text-muted-foreground text-xs">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const rowData = typeof matrix[row] === "object" ? matrix[row] : {};
            return (
              <tr key={row} className="border-b border-border/50">
                <td className="py-2 pr-4 text-sm">{row}</td>
                {cols.map((col) => {
                  // If it's a string-select matrix
                  if (typeof matrix[row] === "string") {
                    return (
                      <td key={col} className="text-center py-2 px-1">
                        <button
                          onClick={() => setSimpleValue(row, col)}
                          className={`w-full px-2 py-1 rounded text-xs transition-colors ${
                            matrix[row] === col
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-muted"
                          }`}
                        >
                          {matrix[row] === col ? "Selected" : ""}
                        </button>
                      </td>
                    );
                  }
                  return (
                    <td key={col} className="text-center py-2 px-1">
                      <Input
                        type="number"
                        value={rowData[col] ?? ""}
                        min={1}
                        max={5}
                        onChange={(e) =>
                          setCellValue(
                            row,
                            col,
                            e.target.value ? Number(e.target.value) : null
                          )
                        }
                        className="w-14 h-8 text-center text-xs mx-auto"
                      />
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function DynamicListInput({
  question,
  value,
  onChange,
}: {
  question: Question;
  value: any;
  onChange: (value: any) => void;
}) {
  const columns = question.dynamicListColumns || [];
  const rows: Record<string, any>[] = Array.isArray(value) ? value : [];

  function addRow() {
    const empty: Record<string, any> = {};
    columns.forEach((col) => {
      empty[col.key] = col.type === "number" ? null : "";
    });
    onChange([...rows, empty]);
  }

  function removeRow(index: number) {
    onChange(rows.filter((_, i) => i !== index));
  }

  function updateCell(index: number, key: string, cellValue: any) {
    const updated = rows.map((row, i) =>
      i === index ? { ...row, [key]: cellValue } : row
    );
    onChange(updated);
  }

  return (
    <div className="space-y-3">
      {rows.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className="text-left py-2 pr-2 font-medium text-muted-foreground text-xs"
                  >
                    {col.label}
                  </th>
                ))}
                <th className="w-8" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-border/50">
                  {columns.map((col) => (
                    <td key={col.key} className="py-1.5 pr-2">
                      <Input
                        type={col.type === "number" ? "number" : "text"}
                        value={row[col.key] ?? ""}
                        onChange={(e) =>
                          updateCell(
                            i,
                            col.key,
                            col.type === "number" && e.target.value
                              ? Number(e.target.value)
                              : e.target.value
                          )
                        }
                        className="h-8 text-xs"
                      />
                    </td>
                  ))}
                  <td className="py-1.5">
                    <button
                      onClick={() => removeRow(i)}
                      className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button
        onClick={addRow}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
      >
        <Plus className="w-3.5 h-3.5" />
        Add Row
      </button>
    </div>
  );
}
