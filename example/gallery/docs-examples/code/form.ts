/** Source for previews in form.tsx, keyed by upstream preview ID. Generated from the renderer module so each snippet repeats the code its preview runs. */
export const formCode: Partial<Record<string, string>> = {
  'form-basic': `import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
  Typography,
} from '@nh-kng/react-native-heroui';
import { useState } from 'react';
import { Text, View } from 'react-native';

function passwordError(value: string) {
  if (value.length < 8) return 'Password must be at least 8 characters';
  if (!/[A-Z]/.test(value)) return 'Password must contain at least one uppercase letter';
  if (!/[0-9]/.test(value)) return 'Password must contain at least one number';
  return null;
}

export function FormBasic() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const emailError = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$/i.test(email)
    ? null
    : 'Please enter a valid email address';
  const passwordMessage = passwordError(password);
  return (
    <Form
      accessibilityLabel="Sign in"
      className="flex flex-col w-96 max-w-full gap-4"
      onSubmit={() => {
        setSubmitted(true);
        setResult(
          emailError || passwordMessage ? null : JSON.stringify({ email, password }, null, 2)
        );
      }}>
      <TextField isRequired isInvalid={submitted && !!emailError}>
        <Label>Email</Label>
        <Input
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="john@example.com"
        />
        <FieldError>{submitted ? emailError : null}</FieldError>
      </TextField>
      <TextField isRequired isInvalid={submitted && !!passwordMessage}>
        <Label>Password</Label>
        <Input
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Enter your password"
        />
        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
        <FieldError>{submitted ? passwordMessage : null}</FieldError>
      </TextField>
      <View className="flex-row gap-2">
        <Form.Submit>
          <Button>
            <Text className="text-sm text-accent-foreground">✓</Text>
            <Button.Label>Submit</Button.Label>
          </Button>
        </Form.Submit>
        <Button
          variant="secondary"
          onPress={() => {
            setEmail('');
            setPassword('');
            setSubmitted(false);
            setResult(null);
          }}>
          Reset
        </Button>
      </View>
      {result && (
        <Typography.Paragraph type="body-sm" color="muted">
          {\`Form submitted with: \${result}\`}
        </Typography.Paragraph>
      )}
    </Form>
  );
}`,
  'form-custom-styles': `import { Button, FieldError, Form, Input, Label, TextField } from '@nh-kng/react-native-heroui';
import { useState } from 'react';

export function FormCustomStyles() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const isInvalid = submitted && !email;
  return (
    <Form
      accessibilityLabel="Work email"
      className="flex flex-col w-80 max-w-full gap-3 rounded-xl border border-border/80 bg-surface p-4 shadow-sm"
      onSubmit={() => setSubmitted(true)}>
      <TextField isRequired isInvalid={isInvalid}>
        <Label>Work email</Label>
        <Input
          className="bg-field"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="you@company.com"
        />
        {isInvalid && <FieldError>Enter your work email.</FieldError>}
      </TextField>
      <Form.Submit>
        <Button className="w-full">Continue</Button>
      </Form.Submit>
    </Form>
  );
}`,
};
