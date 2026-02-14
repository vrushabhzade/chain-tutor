
;; ChainTutor Course Manager Contract

;; Data Maps
(define-map courses uint {
    title: (string-ascii 100),
    description: (string-utf8 500),
    price: uint,
    instructor: principal,
    active: bool
})

(define-map enrollments {course-id: uint, student: principal} {
    enrolled-at: uint,
    status: (string-ascii 20) ;; "active", "completed"
})

;; Data Variables
(define-data-var course-nonce uint u0)

;; Public Functions

(define-public (create-course (title (string-ascii 100)) (description (string-utf8 500)) (price uint))
    (let ((course-id (+ (var-get course-nonce) u1)))
        (map-set courses course-id {
            title: title,
            description: description,
            price: price,
            instructor: tx-sender,
            active: true
        })
        (var-set course-nonce course-id)
        (ok course-id)
    )
)

(define-public (enroll-in-course (course-id uint))
    (let (
        (course (unwrap! (map-get? courses course-id) (err u404)))
        (price (get price course))
        (instructor (get instructor course))
    )
    ;; Transfer STX from student to instructor directly (simplified for v1)
    ;; In real app, consider escrow or platform fee
    (try! (stx-transfer? price tx-sender instructor))
    
    (map-set enrollments {course-id: course-id, student: tx-sender} {
        enrolled-at: block-height,
        status: "active"
    })
    
    (ok true)
    )
)

;; Read Only Functions

(define-read-only (get-course (course-id uint))
    (map-get? courses course-id)
)

(define-read-only (get-enrollment (course-id uint) (student principal))
    (map-get? enrollments {course-id: course-id, student: student})
)

(define-read-only (get-total-courses)
    (var-get course-nonce)
)
