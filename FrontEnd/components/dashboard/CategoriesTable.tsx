"use client"

import { useState, useEffect } from "react"
import { PlusCircle, Edit, Trash2, MoreHorizontal, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useAuth } from "@/lib/auth/auth-provider"
import { useAppDispatch, useAppSelector } from "@/lib/store"
import {
  getAllCategoryThunk,
  createCategoryThunk,
  deleteCategoryThunk,
  updateCategoryThunk,
} from "../ReduxSlices/CategorySlice"
import { CategoryModel } from "../CategroyDialogModel/model"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/components/ui/use-toast"

const DEFAULT_EVENT_CATEGORIES = [
  "Music Concert",
  "Tech Conference",
  "Wedding & Reception",
  "Corporate Seminar",
  "Cultural Festival",
  "Sports Tournament",
  "Stand-up Comedy",
  "Hackathon",
  "Design Workshop",
  "Art Exhibition",
  "Food & Wine Fest",
  "Startup Pitch",
  "Charity Gala",
  "Film Screening",
  "Gaming Championship",
  "Fitness & Yoga Camp",
  "Book Fair",
  "Fashion Show",
  "College Fest",
  "Networking Mixer",
  "Webinar & Summit",
  "Trade Expo",
  "Photography Walk",
  "Kids Carnival",
].map((name, index) => ({
  _id: `default-${index + 1}`,
  Category_name: name,
  isDefault: true,
}))

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

export default function CategoriesTable() {
  const [categoryId, setCategoryId] = useState("")
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [editcategory, setEditCategory] = useState("")
  const [action, setAction] = useState("")
  const [category, setCategory] = useState("")
  const [open, setOpen] = useState(false)
  const { toast } = useToast()

  const { auth } = useAuth()
  const dispatch = useAppDispatch()
  const { allcategory, loading } = useAppSelector((state: any) => state.category)

  useEffect(() => {
    if (auth?._id) {
      dispatch(getAllCategoryThunk(auth._id))
    }
  }, [dispatch, auth?._id])

  const displayedCategories =
    Array.isArray(allcategory) && allcategory.length > 0
      ? allcategory
      : DEFAULT_EVENT_CATEGORIES

  const handleSubmitCategory = (e: any) => {
    e?.preventDefault?.()

    if (action === "add") {
      const trimmedName = category.trim()
      if (!trimmedName) {
        toast({
          title: "Validation Error",
          description: "Please enter a category name.",
          variant: "destructive",
        })
        return
      }

      dispatch(
        createCategoryThunk({
          name: trimmedName,
          organizationId: auth?._id,
        })
      ).then((res: any) => {
        if (res.meta.requestStatus === "fulfilled") {
          toast({
            title: "Category created",
            description: "Your category has been successfully created.",
          })
          setCategory("")
          setOpen(false)
          if (auth?._id) {
            dispatch(getAllCategoryThunk(auth._id))
          }
        } else {
          toast({
            title: "Error",
            description: res.payload || "Failed to create category.",
            variant: "destructive",
          })
        }
      })
    } else {
      const trimmedEdit = editcategory.trim()
      if (!trimmedEdit) {
        toast({
          title: "Validation Error",
          description: "Please enter a category name.",
          variant: "destructive",
        })
        return
      }

      dispatch(
        updateCategoryThunk({
          organizationId: auth?._id,
          categoryId,
          name: trimmedEdit,
        })
      ).then((res: any) => {
        if (res.meta.requestStatus === "fulfilled") {
          toast({
            title: "Category updated",
            description: "Your category has been successfully updated.",
          })
          setEditCategory("")
          setOpen(false)
          if (auth?._id) {
            dispatch(getAllCategoryThunk(auth._id))
          }
        } else {
          toast({
            title: "Error",
            description: res.payload || "Failed to update category.",
            variant: "destructive",
          })
        }
      })
    }
  }

  const confirmDelete = () => {
    if (!categoryId) return

    dispatch(deleteCategoryThunk(categoryId)).then((res: any) => {
      if (res.meta.requestStatus === "fulfilled") {
        toast({
          title: "Category deleted",
          description: "Your category has been successfully deleted.",
        })
        if (auth?._id) {
          dispatch(getAllCategoryThunk(auth._id))
        }
      } else {
        toast({
          title: "Error",
          description: res.payload || "Failed to delete category.",
          variant: "destructive",
        })
      }
      setShowDeleteDialog(false)
      setCategoryId("")
    })
  }

  return (
    <>
      <CategoryModel
        open={open}
        setOpen={setOpen}
        loading={loading}
        setCategory={setCategory}
        action={action}
        category={category}
        editcategory={editcategory}
        setEditCategory={setEditCategory}
        handleSubmitCategory={handleSubmitCategory}
      />
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-4 flex justify-between items-center border-b">
          <h3 className="text-lg font-medium">
            Categories ({displayedCategories.length})
          </h3>
          <Button
            onClick={() => {
              setAction("add")
              setCategory("")
              setOpen(true)
            }}
            size="sm"
          >
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </div>

        {loading ? (
          <div className="p-8 space-y-4">
            {[...Array(5)].map((_, index) => (
              <div key={index} className="h-12 bg-gray-200 rounded animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayedCategories.map((item: any) => {
                  const catName = item?.Category_name || ""
                  const isDefault = Boolean(item?.isDefault)

                  return (
                    <TableRow key={item?._id || catName}>
                      <TableCell className="font-medium">{catName}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {toSlug(catName)}
                      </TableCell>
                      <TableCell className="text-right">
                        {isDefault ? (
                          <span className="text-xs text-muted-foreground">Default</span>
                        ) : (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => {
                                  setAction("edit")
                                  setEditCategory(catName)
                                  setCategoryId(item?._id)
                                  setOpen(true)
                                }}
                              >
                                <Edit className="mr-2 h-4 w-4" />
                                <span>Edit</span>
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => {
                                  setCategoryId(item?._id)
                                  setShowDeleteDialog(true)
                                }}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                <span>Delete</span>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        )}

        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the category and
                may affect events using this category.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                className="bg-destructive text-destructive-foreground"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    <span>Deleting...</span>
                  </div>
                ) : (
                  "Delete"
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  )
}