"use client";

import { useState } from "react";
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
} from "@/components/ui";

export default function ComponentsDemoPage() {
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadingDemo = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            UI Components Demo
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Showcasing reusable UI components built with TypeScript and Tailwind
            CSS
          </p>
        </div>

        {/* Button Component Demo */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Button Component
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Buttons with variants, sizes, and loading states
            </p>
          </CardHeader>
          <CardBody>
            <div className="space-y-6">
              {/* Variants */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Variants
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Sizes
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              {/* States */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  States
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Button isLoading={isLoading} onClick={handleLoadingDemo}>
                    {isLoading ? "Loading..." : "Click to Load"}
                  </Button>
                  <Button disabled>Disabled</Button>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Input Component Demo */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Input Component
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Inputs with labels, helper text, and error states
            </p>
          </CardHeader>
          <CardBody>
            <div className="space-y-6">
              <Input
                label="Default Input"
                placeholder="Enter text here..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />

              <Input
                label="Required Input"
                placeholder="This field is required"
                required
                helperText="This is helper text to guide the user"
              />

              <Input
                label="Input with Error"
                placeholder="This has an error"
                error="This field is required and cannot be empty"
              />

              <Input
                label="Disabled Input"
                placeholder="Cannot edit this"
                disabled
                defaultValue="Disabled value"
              />
            </div>
          </CardBody>
        </Card>

        {/* Card Component Demo */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Card Component
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Composable card components with header, body, and footer
            </p>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300">
                This card demonstrates the composable nature of the Card
                component. You can use CardHeader, CardBody, and CardFooter
                together or independently.
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                Cards are great for grouping related content and creating visual
                hierarchy in your application.
              </p>
            </div>
          </CardBody>
          <CardFooter>
            <div className="flex gap-2">
              <Button variant="primary" size="sm">
                Action
              </Button>
              <Button variant="outline" size="sm">
                Cancel
              </Button>
            </div>
          </CardFooter>
        </Card>

        {/* Combined Example */}
        <Card>
          <CardHeader>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Combined Example
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Components working together
            </p>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                helperText="We'll never share your email with anyone else."
              />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>
          </CardBody>
          <CardFooter>
            <Button variant="primary">Submit</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
