import { DataTable } from "@/components/data-table/data-table";
import { useId, useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { PlusIcon } from "lucide-react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { useQuery } from "@tanstack/react-query";
import { artistQuery } from "@/service/artist/artist.query";
import FormInput from "@/components/forms/form-input";
import { FormProvider, useForm } from "react-hook-form";
import FormTextArea from "@/components/forms/form-text-area";

const Songs = () => {
  const formId = useId();
  const [openDialog, setOpenDialog] = useState(false);

  const methods = useForm();

  const { data } = useQuery(artistQuery.getAll());

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <>
      <div>
        <div className="flex items-center justify-end px-4 lg:px-6">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setOpenDialog(true)}
            >
              <PlusIcon />
              <span className="hidden lg:inline">Create Song</span>
            </Button>
          </div>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <FormProvider {...methods}>
            <form id={formId} onSubmit={methods.handleSubmit(onSubmit)}>
              <DialogContent className="sm:max-w-7xl">
                <DialogHeader>
                  <DialogTitle>Create Song</DialogTitle>
                  <DialogDescription>
                    Fill in the details for the new song.
                  </DialogDescription>
                </DialogHeader>
                <FieldGroup className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                  <FormInput
                    form={formId}
                    name="title"
                    label="Title"
                    placeholder="Song title..."
                  />

                  <Field>
                    <Label htmlFor="artist">Artist</Label>
                    <Combobox items={[]}>
                      <ComboboxInput placeholder="Select a artist" />
                      <ComboboxContent>
                        <ComboboxEmpty>No artist found.</ComboboxEmpty>
                        <ComboboxList>
                          {(item) => (
                            <ComboboxItem key={item} value={item}>
                              {item.name}
                            </ComboboxItem>
                          )}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                  </Field>

                  <FormInput
                    form={formId}
                    name="slug"
                    label="Slug"
                    placeholder="Song slug..."
                  />

                  <FormInput
                    form={formId}
                    name="originalKey"
                    label="Original Key"
                    placeholder="Original key..."
                  />

                  <FormTextArea
                    form={formId}
                    name="content"
                    label="Song"
                    placeholder="Song content..."
                    className="col-span-full"
                    inputClassName="h-72 overflow-y-auto"
                  />
                </FieldGroup>
                <DialogFooter>
                  <DialogClose
                    render={
                      <Button className="cursor-pointer" variant="outline">
                        Cancel
                      </Button>
                    }
                  />
                  <Button
                    form={formId}
                    className="cursor-pointer"
                    type="submit"
                  >
                    Create Song
                  </Button>
                </DialogFooter>
              </DialogContent>
            </form>
          </FormProvider>
        </Dialog>
      </div>
      <div className="px-4 lg:px-6">
        <DataTable data={[]} columns={[]} />
      </div>
    </>
  );
};

export default Songs;
