import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { AutoComplete } from 'primereact/autocomplete';
import { InputMask } from 'primereact/inputmask';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputTextarea } from 'primereact/inputtextarea';
import { Checkbox } from 'primereact/checkbox';
import { FloatLabel } from 'primereact/floatlabel';
import { Password } from 'primereact/password';
import { MultiSelect } from 'primereact/multiselect';
import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import DoubleButton from './DoubleButton';

type InputType = 
  | 'text' 
  | 'email' 
  | 'password' 
  | 'number' 
  | 'textarea' 
  | 'date' 
  | 'dropdown' 
  | 'multiselect'
  | 'autocomplete' 
  | 'mask' 
  | 'checkbox'
  | 'image';

interface FieldOption {
  label: string;
  value: any;
}

interface FieldConfig<T = Record<string, any>> {  
  name: keyof T;
  label: string;
  type: InputType;
  required?: boolean;
  placeholder?: string;
  mask?: string;
  options?: FieldOption[];
  suggestions?: any[];
  floatLabel?: boolean;
  className?: string;
  disabled?: boolean;
  validation?: (value: any) => string | null;
  multiple?: boolean;
  rows?: number;
  showIcon?: boolean;
  dateFormat?: string;
  minDate?: Date;
  maxDate?: Date;
  min?: number;
  max?: number;
  step?: number;
  maxLength?: number;
  accept?: string;
  maxSize?: number;     
}

interface ModalEditProps<T = Record<string, any>> {
  visible: boolean;
  onHide: () => void;
  fields: FieldConfig<T>[];
  data?: T;
  onSubmit: (formData: T) => void | Promise<void>;
  title?: string;
  submitLabel?: string;
  loading?: boolean;
  className?: string;
}

export default function ModalEdit<T extends Record<string, any> = Record<string, any>>({
  visible,
  onHide,
  fields,
  data,
  onSubmit,
  title = "Editar",
  submitLabel = "Guardar",
  loading = false,
  className = "md:w-full md:max-w-2xl w-3/4"
}: ModalEditProps<T>) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [filteredSuggestions, setFilteredSuggestions] = useState<Record<string, any[]>>({});
  const [imagePreviews, setImagePreviews] = useState<Record<string, string>>({});

  useEffect(() => {
    if (data) {
      setFormData({ ...data });
    } else {
      const initialData: Record<string, any> = {};
      fields.forEach(field => {
        //@ts-ignore
        initialData[field.name] = field.type === 'checkbox' ? false : '';
      });
      setFormData(initialData);
    }
    setErrors({});
    setImagePreviews({});
  }, [data, fields, visible]);

  const handleFieldChange = (fieldName: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
    
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  const handleAutoCompleteSearch = (fieldName: string, query: string) => {
    const field = fields.find(f => f.name === fieldName);
    if (field?.suggestions) {
      const filtered = field.suggestions.filter(item =>
        item.toString().toLowerCase().includes(query.toLowerCase())
      );
      setFilteredSuggestions(prev => ({
        ...prev,
        [fieldName]: filtered
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    fields.forEach(field => {
      //@ts-ignore
      const value = formData[field.name];
      
      if (field.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
        //@ts-ignore
        newErrors[field.name] = `${field.label} es requerido`;
      }
      
      if (field.validation && value) {
        const validationError = field.validation(value);
        if (validationError) {
          //@ts-ignore
          newErrors[field.name] = validationError;
        }
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      await onSubmit(formData as T);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const handleImageChange = (field: FieldConfig, file: File | null) => {
    if (!file) {
      handleFieldChange(field.name, '');
      setImagePreviews(prev => ({ ...prev, [field.name]: '' }));
      return;
    }
    if (field.maxSize && file.size > field.maxSize) {
      setErrors(prev => ({
        ...prev,
        [field.name]: `La imagen excede el tamaño máximo permitido (${Math.round(field.maxSize ? field.maxSize : 10 / 1024 / 1024)}MB)`
      }));
      return;
    }
    handleFieldChange(field.name, file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreviews(prev => ({
        ...prev,
        [field.name]: reader.result as string
      }));
    };
    reader.readAsDataURL(file);
  };

  const renderField = (field: FieldConfig): ReactNode => {
    const value = formData[field.name];
    const hasError = !!errors[field.name];
    const baseInputClassName = `w-full ${hasError ? 'p-invalid' : ''} ${field.className || ''}`;

    const renderInput = () => {
      switch (field.type) {
        case 'text':
        case 'email':
          return (
            <InputText
              id={field.name}
              value={value || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              maxLength={field.maxLength}
              className={baseInputClassName + 'border p-2'}
            />
          );

        case 'password':
          return (
            <Password
              id={field.name}
              value={value || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              className={baseInputClassName}
              toggleMask
            />
          );

        case 'number':
          return (
            <InputNumber
              id={field.name}
              value={value}
              onValueChange={(e) => handleFieldChange(field.name, e.value)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              min={field.min}
              max={field.max}
              step={field.step}
              className={baseInputClassName}
            />
          );

        case 'textarea':
          return (
            <InputTextarea
              id={field.name}
              value={value || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              rows={field.rows || 3}
              className={baseInputClassName}
            />
          );

        case 'date':
          return (
            <Calendar
              id={field.name}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.value)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              dateFormat={field.dateFormat}
              minDate={field.minDate}
              maxDate={field.maxDate}
              showIcon={field.showIcon}
              className={baseInputClassName}
            />
          );

        case 'dropdown':
          return (
            <Dropdown
              id={field.name}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.value)}
              options={field.options || []}
              placeholder={field.placeholder}
              disabled={field.disabled}
              className={baseInputClassName}
            />
          );

        case 'multiselect':
          return (
            <MultiSelect
              id={field.name}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.value)}
              options={field.options || []}
              placeholder={field.placeholder}
              disabled={field.disabled}
              className={baseInputClassName}
            />
          );

        case 'autocomplete':
          return (
            <AutoComplete
              id={field.name}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.value)}
              suggestions={filteredSuggestions[field.name] || []}
              delay={100}
              completeMethod={(e) => handleAutoCompleteSearch(field.name, e.query)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              multiple={field.multiple}
              className={baseInputClassName}
            />
          );

        case 'mask':
          return (
            <InputMask
              id={field.name}
              value={value || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              mask={field.mask || ''}
              placeholder={field.placeholder}
              disabled={field.disabled}
              className={baseInputClassName}
            />
          );

        case 'checkbox':
          return (
            <div className="flex items-center">
              <Checkbox
                inputId={field.name}
                checked={!!value}
                onChange={(e) => handleFieldChange(field.name, e.checked)}
                disabled={field.disabled}
                className={hasError ? 'p-invalid' : ''}
              />
              <label htmlFor={field.name} className="ml-2">{field.label}</label>
            </div>
          );

        case 'image':
          return (
            <div>
              <input
                id={field.name}
                type="file"
                accept={field.accept || 'image/*'}
                onChange={e => {
                  const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
                  handleImageChange(field, file);
                }}
                className={baseInputClassName}
                disabled={field.disabled}
              />
              {imagePreviews[field.name] && (
                <img
                  src={imagePreviews[field.name]}
                  alt="Vista previa"
                  className="mt-2 rounded max-h-32"
                />
              )}
              {/* Si ya hay una imagen previa (por ejemplo, en edición) y no se ha seleccionado una nueva */}
              {!imagePreviews[field.name] && value && typeof value === 'string' && value.startsWith('http') && (
                <img
                  src={value}
                  alt="Vista previa"
                  className="mt-2 rounded max-h-32"
                />
              )}
            </div>
          );

        default:
          return (
            <InputText
              id={field.name}
              value={value || ''}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              disabled={field.disabled}
              className={baseInputClassName}
            />
          );
      }
    };

    if (field.type === 'checkbox') {
      return (
        <div className="p-4">
          {renderInput()}
          {hasError && (
            <small className="p-error block mt-1">{errors[field.name]}</small>
          )}
        </div>
      );
    }

    if (field.floatLabel) {
      return (
        <div className="p-4">
          <FloatLabel>
            {renderInput()}
            <label htmlFor={field.name}>
              {field.label} {field.required && <span className="text-red-500">*</span>}
            </label>
          </FloatLabel>
          {hasError && (
            <small className="p-error block mt-1">{errors[field.name]}</small>
          )}
        </div>
      );
    }

    return (
      <div className="p-4">
        <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
          {field.label} {field.required && <span className="text-red-500">*</span>}
        </label>
        {renderInput()}
        {hasError && (
          <small className="p-error block mt-1">{errors[field.name]}</small>
        )}
      </div>
    );
  };

  return (
    <Dialog
      visible={visible}
      header={title}
      modal
      className={className}
      onHide={onHide}
      draggable={false}
    >
      <form onSubmit={handleSubmit}>
        {fields.map((field) => (
          //@ts-ignore
          <div key={field.name}>
            {
              // @ts-ignore
              renderField(field)
            }
          </div>
        ))}

        <DoubleButton
          onCancel={onHide}
          loading = {loading}
          labelSubmit={submitLabel}
          type='submit'
        />
      </form>
    </Dialog>
  );
}

export type { FieldConfig, FieldOption, ModalEditProps, InputType };
